package ElasticSearch;

import org.apache.http.HttpHost;
import org.apache.http.auth.AuthScope;
import org.apache.http.auth.UsernamePasswordCredentials;
import org.apache.http.impl.client.BasicCredentialsProvider;
import org.elasticsearch.action.search.SearchRequest;
import org.elasticsearch.action.search.SearchResponse;
import org.elasticsearch.client.RequestOptions;
import org.elasticsearch.client.RestClient;
import org.elasticsearch.client.RestClientBuilder;
import org.elasticsearch.client.RestHighLevelClient;
import org.elasticsearch.client.indices.GetIndexRequest;
import org.elasticsearch.client.indices.GetIndexResponse;
import org.elasticsearch.index.query.BoolQueryBuilder;
import org.elasticsearch.index.query.QueryBuilders;
import org.elasticsearch.index.query.RangeQueryBuilder;
import org.elasticsearch.search.SearchHit;
import org.elasticsearch.search.SearchHits;
import org.elasticsearch.search.aggregations.AggregationBuilders;
import org.elasticsearch.search.aggregations.Aggregations;
import org.elasticsearch.search.aggregations.bucket.terms.ParsedStringTerms;
import org.elasticsearch.search.aggregations.bucket.terms.ParsedTerms;
import org.elasticsearch.search.aggregations.bucket.terms.Terms;
import org.elasticsearch.search.aggregations.bucket.terms.TermsAggregationBuilder;
import org.elasticsearch.search.aggregations.metrics.Max;
import org.elasticsearch.search.aggregations.metrics.ParsedMax;
import org.elasticsearch.search.aggregations.metrics.ValueCount;
import org.elasticsearch.search.builder.SearchSourceBuilder;
import org.elasticsearch.search.sort.SortOrder;
import org.json.JSONArray;
import org.json.JSONObject;

import ATM.AppData;
import ATM.DeviceType;

import java.io.IOException;
import java.net.Inet4Address;
import java.net.Inet6Address;
import java.net.InetAddress;
import java.text.SimpleDateFormat;
import java.time.Duration;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.OffsetDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.elasticsearch.search.fetch.subphase.FetchSourceContext;
import org.elasticsearch.common.Strings;
public class FetchSpecificSource {

        public static void main(String[] args) throws IOException {


                JSONArray jsonArray = new JSONArray();
        

                        RestClientBuilder builder = RestClient.builder(new HttpHost("192.168.0.48", 9200, "http"))
                                        .setHttpClientConfigCallback(httpClientBuilder -> {
                                                BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
                                                credentialsProvider.setCredentials(AuthScope.ANY,
                                                                new UsernamePasswordCredentials("elastic", "elastic"));
                                                return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
                                        }).setRequestConfigCallback(requestConfigBuilder -> {
                                                // Set the socket timeout to 60 seconds (60000 milliseconds)
                                                return requestConfigBuilder.setSocketTimeout(60000);
                                        });
                        RestHighLevelClient client = new RestHighLevelClient(builder);
                         try {
                                 
                                 SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

                                        // Create a boolean query to match the host using a wildcard pattern on all
                                        // fields
                                        BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

//                                        RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
//                                        boolQuery.must(rangeQuery);
                                        // boolQuery.must(termsQuery1);
                                        // searchSourceBuilder.size(10);

                                        searchSourceBuilder.query(boolQuery);

                                        searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
                                        // searchSourceBuilder.size(0);
                                        searchSourceBuilder.trackTotalHits(true);
                                        searchSourceBuilder.aggregation(AggregationBuilders.terms("ip_counts").field("logger_ip")).size(2000);
                                        // SearchResponse searchResponse =
                                        // ElasticConnection.searchrequest(searchSourceBuilder);
//                                        SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder);
                                        
//                                        SearchRequest searchRequest = new SearchRequest("*");
//                                        
//                                        String indexPattern = "*";
//                                        GetIndexRequest request = new GetIndexRequest("*");

//                                        GetIndexResponse response = getConnection().indices().get(request, RequestOptions.DEFAULT);
//                                        String[] indices = response.getIndices();

//                                        for (int i = 0; i < indices.length; i++) {
////                                                if (!indices[i].contains(".")) {
////                                                        if (indexPattern.contentEquals("*")) {
////                                                                indexPattern = indices[i];
////                                                        } else {
//                                                                indexPattern = indexPattern + "," + indices[i];
////                                                        }
////                                                        System.out.println("[INFO] index " + indices[i]);
////                                                }
//                                        }

                                        
                                        SearchRequest searchRequest = new SearchRequest();
                                        searchRequest.indices("*");
                                        searchRequest.source(searchSourceBuilder);
                                
//                                        searchRequest = new SearchRequest();
//                                        searchRequest.indices(indexPattern);
//                                        searchRequest.source(source);
//                                        searchResponse = getConnection().search(searchRequest, RequestOptions.DEFAULT);
                                        
                                        SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
                                        // System.out.println("searchResponse of host:" + searchResponse);
                                        Aggregations aggregations = searchResponse.getAggregations();
                                        Terms ipCounts = aggregations.get("ip_counts");

                                        for (Terms.Bucket bucket : ipCounts.getBuckets()) {
                                                String hostIp = bucket.getKeyAsString();
                                                long count = bucket.getDocCount();
                                                // System.out.println(hostIp1+ ":" + count);
                                                InetAddress address = InetAddress.getByName((String) hostIp);

                                                if (address instanceof Inet4Address) {
                                                        hostIp = (String) hostIp;
                                                        System.out.println("hostIp:" + hostIp);
                                                        
                                                        
                                                        System.out.println("hostIp::"+hostIp+"count:::"+count);
//                                                        if (!hostIpCountMap.containsKey(hostIp)) {
//                                                                String deviceType = hmip.get(hostIp);

//                                                                System.out.println("deviceType:" + deviceType);
//                                                                if (deviceType != null) {
//                                                                        hostIpCountMap.put(hostIp, count);
                                                        
                                                        

                                                } 
                                                // Use hostIp from aggregation bucket as the key in hostIpCountMap

                                        }
                                 
                         } catch (Exception e) {
                            // Handle exceptions
                            e.printStackTrace();
                        } finally {
                            // Close the client
                            client.close();
                        }
                      
                }
        
        
}
