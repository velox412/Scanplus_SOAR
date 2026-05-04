package velox.co.in.siem.service;


import org.elasticsearch.action.search.SearchRequest;
import org.elasticsearch.action.search.SearchResponse;
import org.elasticsearch.client.RequestOptions;
import org.elasticsearch.client.RestHighLevelClient;
import org.elasticsearch.client.indices.GetIndexRequest;
import org.elasticsearch.client.indices.GetIndexResponse;

import org.elasticsearch.index.query.QueryBuilders;
import org.elasticsearch.search.builder.SearchSourceBuilder;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.io.IOException;

@Service("eklasticService")
public class EklasticService {

    private final RestHighLevelClient restHighLevelClient;

    @Autowired
    public EklasticService(RestHighLevelClient restHighLevelClient) {
        this.restHighLevelClient = restHighLevelClient;
    }

    public SearchResponse searchRequest(SearchSourceBuilder source) {
        SearchRequest searchRequest = null;
        SearchResponse searchResponse = null;

        try {
            String indexPattern = "*";
            GetIndexRequest request = new GetIndexRequest("*");

            GetIndexResponse response = restHighLevelClient.indices().get(request, RequestOptions.DEFAULT);
            System.out.println("restHighLevelClient:"+response);
            String[] indices = response.getIndices();
            for (int i = 0; i < indices.length; i++) {
                if (!indices[i].contains(".")) {
                    if (indexPattern.contentEquals("*")) {
                        indexPattern = indices[i];
                    } else {
                        indexPattern = indexPattern + "," + indices[i];
                    }
                    System.out.println("[INFO] index " + indices[i]);
                }
            }

            searchRequest = new SearchRequest();
            searchRequest.indices(indexPattern);

            searchRequest.source(source);

            searchResponse = restHighLevelClient.search(searchRequest, RequestOptions.DEFAULT);
        } catch (IOException e) {
            e.printStackTrace();
        }
//        finally {
//        	try {
//	            if (restHighLevelClient != null) {
//	                restHighLevelClient.close();
//	            }
//	        } catch (IOException e) {
//	            // Handle any potential IOException when closing the client
//	            e.printStackTrace();
//	        }
//		
//        }
        return searchResponse;
    }
   
	
    
}
