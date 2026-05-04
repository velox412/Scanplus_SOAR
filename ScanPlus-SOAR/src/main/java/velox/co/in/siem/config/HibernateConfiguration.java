package velox.co.in.siem.config;

import java.io.IOException;
import java.util.Properties;

import javax.sql.DataSource;

import org.apache.http.HttpHost;
import org.apache.http.auth.AuthScope;
import org.apache.http.auth.UsernamePasswordCredentials;
import org.apache.http.impl.client.BasicCredentialsProvider;
import org.elasticsearch.client.RestClient;
import org.elasticsearch.client.RestClientBuilder;
import org.elasticsearch.client.RestHighLevelClient;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.PropertySource;
import org.springframework.core.env.Environment;
import org.springframework.jdbc.datasource.DriverManagerDataSource;
import org.springframework.orm.hibernate5.HibernateTransactionManager;
import org.springframework.orm.hibernate5.LocalSessionFactoryBean;
import org.springframework.transaction.annotation.EnableTransactionManagement;

import ATM.AppData;


@Configuration
@EnableTransactionManagement
@ComponentScan({ "velox.co.in.siem.config" })
@PropertySource(value = { "classpath:application.properties" })
public class HibernateConfiguration {

	@Autowired
	private Environment environment;

	// mapping entity class for table creation
	@Bean
	public LocalSessionFactoryBean sessionFactory() {
		LocalSessionFactoryBean sessionFactory = new LocalSessionFactoryBean();
		sessionFactory.setDataSource(dataSource());
		sessionFactory.setPackagesToScan(new String[] { "velox.co.in.siem.model" });
		sessionFactory.setHibernateProperties(hibernateProperties());
		setProperties();
		return sessionFactory;
	}
	

	// database authentication
	@Bean
	public DataSource dataSource() {
		DriverManagerDataSource dataSource = new DriverManagerDataSource();
		dataSource.setDriverClassName(environment.getRequiredProperty("jdbc.driverClassName"));
		dataSource.setUrl(environment.getRequiredProperty("jdbc.url"));
		dataSource.setUsername(environment.getRequiredProperty("jdbc.username"));
		dataSource.setPassword(environment.getRequiredProperty("jdbc.password"));
		return dataSource;
	}

	private Properties hibernateProperties() {
		Properties properties = new Properties();
		// hibernate property
		properties.put("hibernate.dialect", environment.getRequiredProperty("hibernate.dialect"));
		properties.put("hibernate.hbm2ddl.auto", environment.getRequiredProperty("spring.jpa.hibernate.ddl-auto"));
		properties.put("hibernate.show_sql", environment.getRequiredProperty("hibernate.show_sql"));
		properties.put("hibernate.format_sql", environment.getRequiredProperty("hibernate.format_sql"));

		// connection pooling by cp
		properties.put("hibernate.c3p0.min_size", environment.getRequiredProperty("hibernate.c3p0.min_size"));
		properties.put("hibernate.c3p0.max_size", environment.getRequiredProperty("hibernate.c3p0.max_size"));
		properties.put("hibernate.c3p0.timeout", environment.getRequiredProperty("hibernate.c3p0.timeout"));
		properties.put("hibernate.c3p0.max_statements",
				environment.getRequiredProperty("hibernate.c3p0.max_statements"));
		properties.put("hibernate.c3p0.idle_test_period",
				environment.getRequiredProperty("hibernate.c3p0.idle_test_period"));
		

		properties.put("LOGGER_PORT",environment.getRequiredProperty("LOGGER_PORT"));
		return properties;
	}

	@Bean
	@Autowired
	public HibernateTransactionManager transactionManager(SessionFactory s) {
		HibernateTransactionManager txManager = new HibernateTransactionManager();
		txManager.setSessionFactory(s);
		return txManager;
	}
	
	@Bean
	public String setProperties() {
		
		System.out.println("inside setProperties####");
		
		AppData.LOGGER_PORT=environment.getRequiredProperty("LOGGER_PORT");
        AppData.SOAR_SERVER_IP=environment.getRequiredProperty("SOAR_SERVER_IP");
		AppData.SOAR_SERVER_PORT=Integer.parseInt(environment.getRequiredProperty("SOAR_SERVER_PORT"));
		AppData.ELASTICSEARCHIP=environment.getRequiredProperty("es.ipaddress");
		AppData.ELASTICSEARCHPORT=Integer.parseInt(environment.getRequiredProperty("es.port"));
		AppData.ELASTICSEARCHUSERNAME=environment.getRequiredProperty("es.username");
		AppData.ELASTICSEARCHPASSWORD=environment.getRequiredProperty("es.password");
		AppData.ALERT_INDEX = environment.getRequiredProperty("ALERT_INDEX");
		AppData.CASE_INDEX = environment.getRequiredProperty("CASE_INDEX");
		AppData.ANTIAPT_INDEX = environment.getRequiredProperty("ANTIAPT_INDEX");
		AppData.EDR_INDEX = environment.getRequiredProperty("EDR_INDEX");
		AppData.CUSTOM_ALERT_INDEX = environment.getRequiredProperty("CUSTOM_ALERT_INDEX");
		AppData.ALERT_CASES_INDEX = environment.getRequiredProperty("ALERT_CASES_INDEX");
		AppData.SCOPE_INDEX = environment.getRequiredProperty("SCOPE_INDEX");
		AppData.QUERY_INDEX = environment.getRequiredProperty("QueryIndex");

//		AppData.LogStaship = environment.getRequiredProperty("LogstashIpaddress");
//		AppData.LogStashport = Integer.parseInt(environment.getRequiredProperty("LogstashPort"));
		//AppData1.SOAR_SERVER_IP=environment.getRequiredProperty("SOAR_SERVER_IP");
			
	    //AppData1.SOAR_SERVER_PORT=Integer.parseInt(environment.getRequiredProperty("SOAR_SERVER_PORT"));
		
		return null;
	}
	
	@Bean(destroyMethod = "close")
//	@Order(100)
	public RestHighLevelClient getConnection() {
		RestHighLevelClient client = null;
		try {
			System.out.println("[INFO]  AppData.ELASTICSEARCHIP:" + AppData.ELASTICSEARCHIP
					+ "AppData.ELASTICSEARCHPORT:" + AppData.ELASTICSEARCHPORT + "AppData.ELASTICSEARCHUSERNAME:"
					+ AppData.ELASTICSEARCHUSERNAME + "AppData.ELASTICSEARCHPASSWORD:" + AppData.ELASTICSEARCHPASSWORD);


			RestClientBuilder builder = RestClient
					.builder(new HttpHost(AppData.ELASTICSEARCHIP, AppData.ELASTICSEARCHPORT, "http"))
					.setHttpClientConfigCallback(httpClientBuilder -> {
						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
						credentialsProvider.setCredentials(AuthScope.ANY, new UsernamePasswordCredentials(
								AppData.ELASTICSEARCHUSERNAME, AppData.ELASTICSEARCHPASSWORD));
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					}).setRequestConfigCallback(requestConfigBuilder -> {
						// Set the socket timeout to 60 seconds (60000 milliseconds)
						return requestConfigBuilder.setSocketTimeout(60000);
					});
			client = new RestHighLevelClient(builder);
			return client;

		} catch (Exception e) {

			e.printStackTrace();
			try {
				client.close();
			} catch (IOException e1) {
				// TODO Auto-generated catch block
				e1.printStackTrace();
			}
			return null;
		}
//		return client;
	}
}
