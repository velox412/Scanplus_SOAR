package velox.co.in.siem.dao;

import org.apache.http.auth.AuthScope;
import org.apache.http.auth.UsernamePasswordCredentials;
import org.apache.http.impl.client.BasicCredentialsProvider;
import org.elasticsearch.action.search.SearchRequest;
import org.elasticsearch.action.search.SearchResponse;
import org.elasticsearch.client.RequestOptions;
import org.elasticsearch.client.RestClient;
import org.elasticsearch.client.RestClientBuilder;
import org.elasticsearch.client.RestHighLevelClient;
import org.elasticsearch.index.query.BoolQueryBuilder;
import org.elasticsearch.index.query.QueryBuilders;
import org.elasticsearch.search.aggregations.AggregationBuilders;
import org.elasticsearch.search.aggregations.bucket.terms.Terms;
import org.elasticsearch.search.aggregations.metrics.Avg;
import org.elasticsearch.search.builder.SearchSourceBuilder;
import org.elasticsearch.search.aggregations.bucket.terms.TermsAggregationBuilder;
import org.apache.http.impl.nio.client.HttpAsyncClientBuilder;
import org.apache.http.impl.client.CloseableHttpClient;
import org.apache.http.impl.client.HttpClients;
import org.elasticsearch.client.RestClientBuilder.HttpClientConfigCallback;

import java.io.IOException;

import org.json.JSONArray;
import org.json.JSONObject;

public class kpireportdatafetching {
	private static final String ES_HOST = "192.168.0.227";
	private static final int ES_PORT = 9200;
	private static final String ES_USER = "elastic";
	private static final String ES_PASSWORD = "elastic";
	private static final String METRICBEAT_INDEX_PATTERN = "metricbeat-*";
	private static final String CPU_USAGE_FIELD = "system.cpu.total.pct";

	public String getSystemOverview() throws IOException {
		try (RestHighLevelClient client = createClient()) {
			JSONObject result = new JSONObject();

			// Overall metrics
			SearchRequest overallRequest = createOverallSearchRequest();
			SearchResponse overallResponse = client.search(overallRequest, RequestOptions.DEFAULT);

			Avg cpu = overallResponse.getAggregations().get("avg_cpu");
			Avg memory = overallResponse.getAggregations().get("avg_memory");
			Avg disk = overallResponse.getAggregations().get("avg_disk");

			System.out.printf(" Overall Avg CPU: %.2f%%\n", cpu.getValue() * 100);
			System.out.printf(" Overall Avg Memory: %.2f%%\n", memory.getValue() * 100);
			System.out.printf(" Overall Avg Disk: %.2f%%\n", disk.getValue() * 100);

			// Convert to percent in JSON
			result.put("avg_cpu", cpu.getValue() * 100);
			result.put("avg_memory", memory.getValue() * 100);
			result.put("avg_disk", disk.getValue() * 100);

			// Host-wise metrics
			System.out.println("Sending host-wise system overview search request...");
			SearchRequest hostRequest = createHostSearchRequest();
			SearchResponse hostResponse = client.search(hostRequest, RequestOptions.DEFAULT);

			Terms hostAgg = hostResponse.getAggregations().get("by_host");
			JSONArray hosts = new JSONArray();

			for (Terms.Bucket bucket : hostAgg.getBuckets()) {
				String hostname = bucket.getKeyAsString();
				Avg hostCpu = bucket.getAggregations().get("avg_cpu");
				Avg hostMemory = bucket.getAggregations().get("avg_memory");
				Avg hostDisk = bucket.getAggregations().get("avg_disk");

				System.out.printf(" Host: %s, CPU: %.2f%%, Memory: %.2f%%, Disk: %.2f%%\n", hostname,
						hostCpu.getValue() * 100, hostMemory.getValue() * 100, hostDisk.getValue() * 100);

				JSONObject host = new JSONObject();
				host.put("host", hostname);
				host.put("avg_cpu", hostCpu.getValue() * 100);
				host.put("avg_memory", hostMemory.getValue() * 100);
				host.put("avg_disk", hostDisk.getValue() * 100);
				hosts.put(host);
			}

			result.put("hosts", hosts);
			return result.toString();
		}
	}

	public static RestHighLevelClient createClient() throws IOException {
		BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
		credentialsProvider.setCredentials(AuthScope.ANY, new UsernamePasswordCredentials(ES_USER, ES_PASSWORD));

		RestClientBuilder builder = RestClient.builder(new org.apache.http.HttpHost(ES_HOST, ES_PORT, "http"))
				.setHttpClientConfigCallback(new HttpClientConfigCallback() {
					@Override
					public HttpAsyncClientBuilder customizeHttpClient(HttpAsyncClientBuilder httpClientBuilder) {
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					}
				});

		RestHighLevelClient client = new RestHighLevelClient(builder);

		if (client.ping(RequestOptions.DEFAULT)) {
			System.out.println("✅ Connected to Elasticsearch at " + ES_HOST + ":" + ES_PORT);
		} else {
			System.err.println("❌ Failed to connect to Elasticsearch.");
			throw new IOException("Connection to Elasticsearch failed.");
		}

		return client;
	}

	private static SearchRequest createOverallSearchRequest() {
		SearchRequest searchRequest = new SearchRequest(METRICBEAT_INDEX_PATTERN);
		SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();

		BoolQueryBuilder query = QueryBuilders.boolQuery().filter(QueryBuilders.rangeQuery("@timestamp").gte("now-5m"));
		sourceBuilder.query(query);
		sourceBuilder.aggregation(AggregationBuilders.avg("avg_cpu").field(CPU_USAGE_FIELD));
		sourceBuilder.aggregation(AggregationBuilders.avg("avg_memory").field("system.memory.used.pct"));
		sourceBuilder.aggregation(AggregationBuilders.avg("avg_disk").field("system.filesystem.used.pct"));
		sourceBuilder.size(0);

		searchRequest.source(sourceBuilder);
		return searchRequest;
	}

	private static SearchRequest createHostSearchRequest() {
		SearchRequest request = new SearchRequest(METRICBEAT_INDEX_PATTERN);
		SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();

		BoolQueryBuilder query = QueryBuilders.boolQuery().filter(QueryBuilders.rangeQuery("@timestamp").gte("now-5m"));
		sourceBuilder.query(query);

		TermsAggregationBuilder hostAgg = AggregationBuilders.terms("by_host").field("host.name").size(100);
		hostAgg.subAggregation(AggregationBuilders.avg("avg_cpu").field(CPU_USAGE_FIELD));
		hostAgg.subAggregation(AggregationBuilders.avg("avg_memory").field("system.memory.used.pct"));
		hostAgg.subAggregation(AggregationBuilders.avg("avg_disk").field("system.filesystem.used.pct"));

		sourceBuilder.aggregation(hostAgg);
		sourceBuilder.size(0);

		request.source(sourceBuilder);
		return request;
	}
}
