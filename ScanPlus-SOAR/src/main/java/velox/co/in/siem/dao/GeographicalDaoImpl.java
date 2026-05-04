package velox.co.in.siem.dao;

import java.io.FileNotFoundException;
import java.io.Serializable;
import java.sql.Timestamp;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;

import javax.servlet.http.HttpSession;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.elasticsearch.action.search.SearchRequest;
import org.elasticsearch.client.RestClientBuilder;
import org.elasticsearch.client.RestHighLevelClient;
import org.hibernate.Criteria;
import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.ProjectionList;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.transform.Transformers;
import org.json.JSONArray;
import org.json.simple.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.env.Environment;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.elasticsearch.search.aggregations.bucket.histogram.DateHistogramAggregationBuilder;
import org.elasticsearch.search.aggregations.bucket.histogram.DateHistogramInterval;
import org.elasticsearch.search.aggregations.bucket.histogram.Histogram;
import com.mysql.fabric.xmlrpc.base.Array;


import ATM.DeviceType;
import ATM.Elastic;
import ElasticSearch.Conditions;
import ElasticSearch.ConnectionElastic;
import ElasticSearch.Field_SET;
import ElasticSearch.QueryFilters;
import velox.co.in.siem.model.ReputationIpDetails;
import velox.co.in.siem.model.Siem_alert_card_flag;
import velox.co.in.siem.model.device_all_syslogs;
import velox.co.in.siem.model.mitre_rule_set;
import velox.co.in.siem.model.siem_event_all_filter_param;
import velox.co.in.siem.model.siem_events_merged_all;
import velox.co.in.siem.model.siem_network_events_merged_all;
import velox.co.in.siem.model.siem_tip;
import velox.co.in.siem.model.toptalker_domains;
import velox.co.in.siem.model.siem_action_for_events;


import java.io.IOException;
import org.elasticsearch.client.indices.GetMappingsRequest;
import org.elasticsearch.client.indices.GetMappingsResponse;
import org.elasticsearch.cluster.metadata.MappingMetadata;
import org.elasticsearch.common.collect.ImmutableOpenMap;
import java.io.IOException;
import java.util.List;
import java.util.Map;


import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collection;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import org.apache.http.HttpHost;
import org.apache.http.auth.AuthScope;
import org.apache.http.auth.UsernamePasswordCredentials;
import org.apache.http.impl.client.BasicCredentialsProvider;
import org.apache.http.util.EntityUtils;
import org.elasticsearch.ElasticsearchStatusException;
import org.elasticsearch.action.fieldcaps.FieldCapabilities;
import org.elasticsearch.action.fieldcaps.FieldCapabilitiesRequest;
import org.elasticsearch.action.fieldcaps.FieldCapabilitiesResponse;
import org.elasticsearch.action.search.ClearScrollRequest;
import org.elasticsearch.action.search.SearchRequest;
import org.elasticsearch.action.search.SearchResponse;
import org.elasticsearch.action.search.SearchScrollRequest;
import org.elasticsearch.client.HttpAsyncResponseConsumerFactory;
import org.elasticsearch.client.Request;
import org.elasticsearch.client.RequestOptions;
import org.elasticsearch.client.Response;
import org.elasticsearch.client.RestClient;
import org.elasticsearch.client.RestHighLevelClient;
import org.elasticsearch.core.TimeValue;
import org.elasticsearch.index.query.BoolQueryBuilder;
import org.elasticsearch.index.query.QueryBuilders;
import org.elasticsearch.index.query.RangeQueryBuilder;
import org.elasticsearch.search.SearchHit;
import org.elasticsearch.search.SearchHits;
import org.elasticsearch.search.aggregations.AggregationBuilders;
import org.elasticsearch.search.aggregations.Aggregations;
import org.elasticsearch.search.aggregations.bucket.terms.Terms;
import org.elasticsearch.search.aggregations.bucket.terms.TermsAggregationBuilder;
import org.elasticsearch.search.aggregations.metrics.ValueCountAggregationBuilder;
import org.elasticsearch.search.builder.SearchSourceBuilder;
import org.elasticsearch.search.sort.SortBuilders;
import org.elasticsearch.search.sort.SortOrder;
import org.json.JSONArray;

import com.carrotsearch.hppc.cursors.ObjectCursor;
import com.carrotsearch.hppc.cursors.ObjectObjectCursor;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import ATM.AppData;
import ATM.DeviceType;

import org.elasticsearch.index.query.QueryBuilder;





@Repository("geographical_dao")
@Transactional
public class GeographicalDaoImpl extends AbstractDao<siem_event_all_filter_param, Integer> implements GeographicalDao {
	@Autowired
	SessionFactory sessionFactory;
	@Autowired
	Environment environment;
//	private static final Logger logger = LogManager.getLogger(ElasticSearchRun.class.getName());

	//PropertyReader properties = null;
	//ElasticSearchConnector es = null;

	@Override
	public JSONArray getType() {
		JSONArray array1 = new JSONArray();
		try {

			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("l_threat"), "l_threat");

			Criteria detailscriteria = getSession().createCriteria(siem_events_merged_all.class)
					.setProjection(Projections.distinct(proList));

			@SuppressWarnings("unchecked")
			List<siem_events_merged_all> data = detailscriteria
					.setResultTransformer(Transformers.aliasToBean(siem_events_merged_all.class)).list();
			for (siem_events_merged_all all : data) {
				if (!(all.getL_threat().equalsIgnoreCase("NA"))) {
					array1.put(all.getL_threat());
				}

			}

		} catch (Exception e) {
			//System.out.println("Exception in ApplicationUserController getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		return array1;
	}

	@Override
	public JSONArray getSubType(String type) {
		JSONArray array2 = null;

		try {
			array2 = new JSONArray();
			siem_events_merged_all saveLogin = null;
			saveLogin = new siem_events_merged_all();

			//System.out.println("Typesss:" + type);
//			if (type.equalsIgnoreCase("NETWORK") || type.equalsIgnoreCase("configchange")
//					|| type.equalsIgnoreCase("Authentication")) {
			try {
				ProjectionList proList1 = Projections.projectionList();
				proList1.add(Projections.property("l_param"), "l_param");
				// crit.setProjection(Projections.distinct(proList));
				Criteria detailscriteria1 = getSession().createCriteria(siem_events_merged_all.class)
						.setProjection(Projections.distinct(proList1));
				detailscriteria1.add(Restrictions.eq("l_threat", type));
				detailscriteria1.add(Restrictions.not(Restrictions.eq("l_param", "All")));
				@SuppressWarnings("unchecked")
				List<siem_events_merged_all> data = detailscriteria1
						.setResultTransformer(Transformers.aliasToBean(siem_events_merged_all.class)).list();
				for (siem_events_merged_all all : data) {
					// //System.out.println("Devive IP : " + all.getL_param());
					array2.put(all.getL_param());
				}
			} catch (Exception e) {
				// TODO: handle exception
			}
			// }

		} catch (Exception e) {
			//System.out.println("Exception in ApplicationUserController getCommandReportDao method: " + e);
			e.printStackTrace();
		}

		return array2;
	}

	@Override
	public JSONArray getAllEventListing(String value, String ip, String range, String range2, HttpSession session) {
		// //System.out.println("value::::::::: " + value);
		// //System.out.println("ip::::::::: " + ip);
		int percentage = 0;
		double total_per = 0.0;
		double per = 0;
		// //System.out.println("values of evnets getAllEventListing:" + value);
		HashMap<Integer, String> values = DeviceType.values;
		// HashMap<Integer, String> l_level = DeviceType.l_level;
		JSONArray jarray = null;
		jarray = new JSONArray();
		HashMap<String, String> hm = DeviceType.hm;
		String param1 = "";
		String param = "";
		// String l_level70 = l_level.get(1);
		// String[] stringarray222 = l_level70.split("[~]+");
		// String l = stringarray222[0];
		// String p = stringarray222[1];

		/*
		 * int l = Integer.parseInt(stringarray222[0]); int p =
		 * Integer.parseInt(stringarray222[1]);
		 */
		if (!ip.equalsIgnoreCase("all")) {
			param1 = " AND ip_address='" + ip + "'";
			// //System.out.println("Param1::::::::: '''''" + param1);
			// //System.out.println("inside all ::::::::");
		}
		if (value.contains("#")) {

			String val[] = value.split("#");
			// //System.out.println("Value:val[0]:" + val[0]);
			// //System.out.println("Value:val[1]:" + val[1]);
			String type = val[0];
			String subType = val[1];
//			if (subType.contains(",")) {
//				subType = "all";
//			}
			// //System.out.println("Subtype value:" + subType);
			String[] stringarray11 = subType.split("[,]+");
			for (int i1 = 0; i1 < stringarray11.length; i1++) {
				// //System.out.println("stringarray11" + stringarray11[i1]);
				Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
				crit = crit.setProjection(Projections.projectionList().add(Projections.property("r_time"))
						.add(Projections.property("ip_address")).add(Projections.property("l_source_ip"))
						.add(Projections.property("l_source_port")).add(Projections.property("l_destination_ip"))
						.add(Projections.property("l_destination_port")).add(Projections.property("l_param"))
						.add(Projections.property("l_value")).add(Projections.property("l_level"))
						.add(Projections.property("l_msg")).add(Projections.property("l_threat"))
						.add(Projections.property("l_level")).add(Projections.property("l_protocol"))
						.add(Projections.property("sr_no")).add(Projections.property("l_date"))
						.add(Projections.property("l_severity")));

				String value1 = values.get(1);

				String[] stringarray1 = value1.split("[~]+");
				int m = Integer.parseInt(stringarray1[0]);
				int d = Integer.parseInt(stringarray1[1]);
				int h = Integer.parseInt(stringarray1[2]);
				SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
				Calendar c = Calendar.getInstance();
				// Date date1 = c.getTime();
				Date dateold = c.getTime();
				c.add(Calendar.SECOND, 10);
				Date date = c.getTime();
				c.setTime(dateold);
				c.add(Calendar.MONTH, -m);
				c.add(Calendar.DATE, -d);
				c.add(Calendar.HOUR, -h);

				// Convert calendar back to Date
				Date currentDatePlusOne = c.getTime();

				crit.add(Restrictions.gt("r_time", currentDatePlusOne));
				crit.add(Restrictions.lt("r_time", date));

				crit.add(Restrictions.eq("l_threat", type));
				// crit.add(Restrictions.ge("l_level", l));
				crit.add(Restrictions.eq("l_param", stringarray11[i1]));
				List<Object[]> lis = crit.list();
				// //System.out.println("query::: size" + lis.size());
				for (Object[] objects : lis) {
					JSONArray array1 = new JSONArray();
					JSONObject jsonrowfilter = new JSONObject();
					jsonrowfilter.put("date", objects[0]);
					jsonrowfilter.put("insertionTime", objects[0]);
					jsonrowfilter.put("ruleDetectionTime", objects[0]);
					jsonrowfilter.put("severityLevel", objects[15]);
					jsonrowfilter.put("threatLevel", objects[11].toString());
					if (objects[6].toString().contains("tcp")) {
						jsonrowfilter.put("protocolType", "TCP");
					} else {
						jsonrowfilter.put("protocolType", "UDP");
					}
					jsonrowfilter.put("ip", objects[1]);
					String ip1 = objects[1].toString();
					// //System.out.println("ip1 ::::"+ip1);
					String d_type = hm.get(ip1);
					if (d_type == null) {
						jsonrowfilter.put("device", "NA");
						jsonrowfilter.put("branch", "NA");
					} else {
						String[] stringarray = d_type.split("[~]+");
						jsonrowfilter.put("device", stringarray[0]);
						jsonrowfilter.put("branch", stringarray[1]);
					}

					if (objects[2].toString().equalsIgnoreCase("NA")) {

						jsonrowfilter.put("sourceip", objects[2]);
						// //System.out.println("sourceip == " + objects[2]);
					} else {
						jsonrowfilter.put("sourceip",
								"<a href='#' style='color:#60a3e8'   data-target='#modal-editdevice' data-toggle='modal' onclick='viewsourceip(\""
										+ objects[2].toString() + "\")'>" + objects[2].toString() + "</a>");
					}
					if (objects[3].toString().contains(",")) {
						jsonrowfilter.put("sourceport", "Multiple Ports");
					} else {
						jsonrowfilter.put("sourceport", objects[3]);
					}

					if (objects[4].toString().equalsIgnoreCase("NA")) {
						jsonrowfilter.put("destionip", objects[1]);
					} else {
						jsonrowfilter.put("destionip", objects[4]);
					}

					if (objects[5].toString().contains(",")) {
						jsonrowfilter.put("destionport", "Multiple Ports");
					} else {
						jsonrowfilter.put("destionport", objects[5]);
					}
					jsonrowfilter.put("rule", objects[10]);
					jsonrowfilter.put("param", objects[6]);
					if (objects[7] == null || objects[7].equals(" ")) {
						jsonrowfilter.put("value", "NA");
					} else {
						String pattern = ".*T[^u]\\d+\\..*";
						String pattern1 = ".*T[^u]\\d+";
						if (objects[7].toString().matches(pattern) || objects[7].toString().matches(pattern1)) {
							jsonrowfilter.put("value",
									"<a href='#'  style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
											+ objects[7].toString() + "\")'>" + objects[7].toString() + "</a>");
						} else {
							jsonrowfilter.put("value", objects[7].toString());
						}
					}
					jsonrowfilter.put("count", objects[8]);
					jsonrowfilter.put("msg", objects[9]);
					jsonrowfilter.put("action",
							"<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
									+ objects[1] + "\",\"" + objects[2] + "\", \"" + objects[10] + "\",\"" + objects[12]
									+ "\",\"" + objects[3] + "\",\"" + objects[4] + "\",\"" + objects[5] + "\",\""
									+ objects[6] + "\",\"" + objects[13] + "\")'>" + '+' + "</a>");
					String isLevel = "";
					if (objects[11] == null) {
						isLevel = "false";
					} else {
						String level1 = objects[11].toString();
						total_per = Double.parseDouble(level1) / 7;
						percentage = (int) (total_per * 100);
					}
					jsonrowfilter.put("level", percentage);
					if (!objects[14].toString().equalsIgnoreCase("NA")) {
						// //System.out.println("Insdie values:="+objects[14].toString());
						Criteria crit1 = getSession().createCriteria(siem_tip.class);
						ProjectionList proListt1 = Projections.projectionList();
						proListt1.add(Projections.property("data"));
						proListt1.add(Projections.property("IP"));
						crit1.setProjection(proListt1);
						crit1.add(Restrictions.eq("sr_no", Integer.parseInt(objects[14].toString())));
						List<Object[]> lis11 = crit1.list();
						for (Object[] objects11 : lis11) {
							// //System.out.println("objects11[0] of tipip=" + objects11[0]);
							jsonrowfilter.put("ioc", "Compromised " + objects11[0] + " found in the event.");
						}
					} else {
						jsonrowfilter.put("ioc", "NA");
					}

					Criteria crit1 = getSession().createCriteria(ReputationIpDetails.class);
					ProjectionList proListt1 = Projections.projectionList();
					proListt1.add(Projections.property("blacklistChecks"));
					proListt1.add(Projections.property("vpnDetectionCheck"));
					proListt1.add(Projections.property("reputationScore"));
					proListt1.add(Projections.property("actionTaken"));
					crit1.setProjection(proListt1);
					crit1.add(Restrictions.eq("ipaddress", ip1));
					List<Object[]> lis11 = crit1.list();
					if (lis11.size() != 0) {
						for (Object[] objects11 : lis11) {
							String value123 = objects11[2].toString();
							String score = value123.substring(0, value123.lastIndexOf("%"));
							// //System.out.println("score == " + score);
							jsonrowfilter.put("rulematch", "Yes");
							if (Integer.valueOf(objects[11].toString()) > 5 && Integer.valueOf(score) > 50) {
								List<Object[]> list111 = getSession().createSQLQuery(
										"SELECT action_id,action_name from siem_action_for_events WHERE ip_address='"
												+ ip1 + "' AND source_ip='" + objects[2] + "' AND param='" + objects[6]
												+ "'")
										.list();
								if (list111.size() != 0) {
									for (Object[] objects111 : list111) {
										jsonrowfilter.put("actionTaken",
												"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='actionTakenDetails(\""
														+ objects111[0] + "\")'>" + objects11[3].toString() + " "
														+ objects111[0] + "</a>");
									}
								} else {
									jsonrowfilter.put("actionTaken", "No");
								}
							} else {
								jsonrowfilter.put("actionTaken", "No");
							}
							if (objects[2].toString().equalsIgnoreCase("NA")) {
								jsonrowfilter.put("scoreReputation", "0");
							} else {
								jsonrowfilter.put("scoreReputation", score);
							}
						}
					} else {
						jsonrowfilter.put("rulematch", "NA");
						jsonrowfilter.put("actionTaken", "NA");
						jsonrowfilter.put("scoreReputation", "NA");
					}
					jsonrowfilter.put("Raw_message", "NA");
					jarray.put(jsonrowfilter);

				}
				// //System.out.println("jarrayaad:" + jarray);

			}

		} else if (value.contains("Hr")) {
			String val[] = value.split(" ");
			String hour = val[0];
			String hoursplit[] = hour.split("-");
			String fromHour = hoursplit[0];
			String toHour = hoursplit[1];
			String toHour1 = toHour.replace("Hr", "");
			// //System.out.println("From Hour: " + fromHour + "To Hour: " + toHour1);
			try {
				// //System.out.println("Before Projection List ");
				Session s = getSession();
				// ip_address,l_param,l_msg,l_source_ip,l_destination_ip,l_source_port,l_destination_port,l_count
				// //System.out.println("s =" + s);
				Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
				ProjectionList proList = Projections.projectionList();
				proList.add(Projections.property("r_time"));
				proList.add(Projections.property("ip_address"));
				proList.add(Projections.property("l_source_ip"));
				proList.add(Projections.property("l_source_port"));
				proList.add(Projections.property("l_destination_ip"));
				proList.add(Projections.property("l_destination_port"));
				proList.add(Projections.property("l_param"));
				proList.add(Projections.property("l_value"));
				proList.add(Projections.property("l_level"));
				proList.add(Projections.property("l_msg"));
				proList.add(Projections.property("l_threat"));
				proList.add(Projections.property("l_level"));
				proList.add(Projections.property("l_protocol"));
				proList.add(Projections.property("sr_no"));
				proList.add(Projections.property("l_date"));
				proList.add(Projections.property("l_severity"));

				crit.setProjection(proList);
				// crit.add(Restrictions.ge("l_level", l));
				// //System.out.println("param1"+param1);
				// String s1="DATE(r_time) = DATE(CURDATE())";
				// //System.out.println("s1"+s1);
				// //System.out.println("DB Type:::" +
				// environment.getRequiredProperty("jdbc.url"));
				String DBType = environment.getRequiredProperty("jdbc.url");
				if (DBType.contains("mysql")) {
					crit.add(Restrictions.sqlRestriction("DATE(r_time) = DATE(CURDATE())"));

					crit.add(Restrictions.sqlRestriction("HOUR(r_time) = '" + fromHour + "'"));
				} else {
					crit.add(Restrictions.sqlRestriction("Convert(date,r_time,103) = Convert(date, GETDATE(),103)"));
					crit.add(Restrictions.sqlRestriction("DATEPART(HOUR,r_time) = '" + fromHour + "'"));
				}
				// " + param1 + "
				// crit.add(Restrictions.sqlRestriction(param1));
				List<Object[]> lis = crit.list();

				// int sr_no=0;
				for (Object[] objects : lis) {

					JSONArray jarray1 = null;
					jarray1 = new JSONArray();
					JSONObject jsonrowhr = new JSONObject();
					jsonrowhr.put("date", objects[0]);
					jsonrowhr.put("insertionTime", objects[0]);
					jsonrowhr.put("ruleDetectionTime", objects[0]);
					jsonrowhr.put("severityLevel", objects[15]);
					jsonrowhr.put("threatLevel", objects[11].toString());
					if (objects[6].toString().contains("tcp")) {
						jsonrowhr.put("protocolType", "TCP");
					} else {
						jsonrowhr.put("protocolType", "UDP");
					}

					jsonrowhr.put("ip", objects[1]);
					// jarray1.put(objects[0]);
					// jarray1.put(objects[1]);
					String ip1 = objects[1].toString();
					String d_type = hm.get(ip1);
					if (d_type == null) {
						jsonrowhr.put("device", "NA");
						jsonrowhr.put("branch", "NA");
					} else {
						String[] stringarray = d_type.split("[~]+");
						jsonrowhr.put("device", stringarray[0]);
						jsonrowhr.put("branch", stringarray[1]);
					}

					// jsonrowhr.put("sourceip", objects[2]);
					if (objects[2].toString().equalsIgnoreCase("NA")) {

						jsonrowhr.put("sourceip", objects[2].toString());
						// //System.out.println("sourceip == " + objects[2]);
					} else {
						jsonrowhr.put("sourceip",
								"<a href='#'   style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewsourceip(\""
										+ objects[2].toString() + "\")'>" + objects[2].toString() + "</a>");
					}
					// array1.put(stringarray[0]);
					// array1.put(stringarray[1]);
					// array1.put(d_type);

					// array1.put(objects[2].toString());
					if (objects[3].toString().contains(",")) {
						jsonrowhr.put("sourceport", "Multiple Ports");
					} else {
						jsonrowhr.put("sourceport", objects[3]);
					}

					// jsonrowhr.put("destionip", objects[4]);
					if (objects[4].toString().equalsIgnoreCase("NA")) {
						jsonrowhr.put("destionip", objects[1]);
					} else {
						jsonrowhr.put("destionip", objects[4]);
					}

					if (objects[5].toString().contains(",")) {
						jsonrowhr.put("destionport", "Multiple Ports");
					} else {
						jsonrowhr.put("destionport", objects[5]);
					}
					jsonrowhr.put("rule", objects[10]);
					jsonrowhr.put("param", objects[6]);

					if (objects[7] == null || objects[7].equals(" ")) {
						// //System.out.println("l_value of null=:");

						jsonrowhr.put("value", "NA");
					} else {
						String pattern = ".*T[^u]\\d+\\..*";
						// String line = "Order QT300. Now!";
						String pattern1 = ".*T[^u]\\d+";
						// //System.out.println("objects1[7].toString().matches(pattern1):"+objects1[7].toString().matches(pattern1));
						if (objects[7].toString().matches(pattern) || objects[7].toString().matches(pattern1)) {
							jsonrowhr.put("value",
									"<a href='#'  style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
											+ objects[7].toString() + "\")'>" + objects[7].toString() + "</a>");
						} else {
							// //System.out.println("NO MATCH");
							jsonrowhr.put("value", objects[7].toString());
						}
//					if (objects[7].toString().startsWith("T")) {
//						jsonrowhr.put("value",
//								"<a href='#'    style='color:#60a3e8' data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
//										+ objects[7].toString() + "\")'>" + objects[7].toString() + "</a>");
//					} else {
//						jsonrowhr.put("value", objects[7].toString());
//					}
					}
					jsonrowhr.put("count", objects[8]);
					jsonrowhr.put("msg", objects[9]);
					jsonrowhr.put("action",
							"<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
									+ objects[1] + "\",\"" + objects[2] + "\", \"" + objects[10] + "\",\"" + objects[12]
									+ "\",\"" + objects[3] + "\",\"" + objects[4] + "\",\"" + objects[5] + "\",\""
									+ objects[6] + "\",\"" + objects[13] + "\")'>" + '+' + "</a>");
//					jsonrowhr.put("action",
//							"<a href='#'  data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
//									+ objects[1] + "\",\"" + objects[2] + "\", \"" + objects[10] + "\",\"" + objects[12]
//									+ "\",\"" + objects[3] + "\",\"" + objects[13] + "\")'>" + '+' + "</a>");
					String isLevel = "";
					if (objects[11] == null) {
						isLevel = "false";
					} else {
						String level1 = objects[11].toString();
						// //System.out.println("Integer.parseInt(level1):=" +
						// Double.parseDouble(level1));

						// if (Integer.parseInt(level1) >5) {
						// per= Double.parseDouble(level1)-2;
						// //System.out.println("per:" + per);
						total_per = Double.parseDouble(level1) / 7;
						// //System.out.println("inside level:=" + total_per);
						percentage = (int) (total_per * 100);

					}
					jsonrowhr.put("level", percentage);
					if (!objects[14].toString().equalsIgnoreCase("NA")) {
						// //System.out.println("Insdie values:="+objects[14].toString());
						Criteria crit1 = getSession().createCriteria(siem_tip.class);
						ProjectionList proListt1 = Projections.projectionList();
						proListt1.add(Projections.property("data"));
						proListt1.add(Projections.property("IP"));

						crit1.setProjection(proListt1);

						crit1.add(Restrictions.eq("sr_no", Integer.parseInt(objects[14].toString())));

						List<Object[]> lis11 = crit1.list();
						for (Object[] objects11 : lis11) {
							// if(objects11[0].equals(srip11)) {
							// jsonrow.put("domain_ip", objects11[0]);
							// //System.out.println("objects11[0] of tipip="+objects11[0]);
							jsonrowhr.put("ioc", "Compromised " + objects11[0] + " found in the event.");

						}

					} else {
						jsonrowhr.put("ioc", "NA");
					}

					Criteria crit1 = getSession().createCriteria(ReputationIpDetails.class);
					ProjectionList proListt1 = Projections.projectionList();
					proListt1.add(Projections.property("blacklistChecks"));
					proListt1.add(Projections.property("vpnDetectionCheck"));
					proListt1.add(Projections.property("reputationScore"));
					proListt1.add(Projections.property("actionTaken"));
					crit1.setProjection(proListt1);
					crit1.add(Restrictions.eq("ipaddress", ip1));
					List<Object[]> lis11 = crit1.list();
					if (lis11.size() != 0) {
						for (Object[] objects11 : lis11) {
							String value123 = objects11[2].toString();
							String score = value123.substring(0, value123.lastIndexOf("%"));
							// //System.out.println("score == " + score);
							jsonrowhr.put("rulematch", "Yes");
							if (Integer.valueOf(objects[11].toString()) > 5 && Integer.valueOf(score) > 50) {
								List<Object[]> lis111 = getSession().createSQLQuery(
										"SELECT action_id,action_name from siem_action_for_events WHERE ip_address='"
												+ ip1 + "' AND source_ip='" + objects[2] + "' AND param='" + objects[6]
												+ "'")
										.list();
								if (lis111.size() != 0) {
									for (Object[] objects111 : lis111) {
										jsonrowhr.put("actionTaken",
												"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='actionTakenDetails(\""
														+ objects111[0] + "\")'>" + objects11[3].toString() + " "
														+ objects111[0] + "</a>");
									}
								} else {
									jsonrowhr.put("actionTaken", "No");
								}
							} else {
								jsonrowhr.put("actionTaken", "No");
							}
							if (objects[2].toString().equalsIgnoreCase("NA")) {
								jsonrowhr.put("scoreReputation", "0");
							} else {
								jsonrowhr.put("scoreReputation", score);
							}
						}
					} else {
						jsonrowhr.put("rulematch", "NA");
						jsonrowhr.put("actionTaken", "NA");
						jsonrowhr.put("scoreReputation", "NA");
					}
					jsonrowhr.put("Raw_message", "NA");

					jarray.put(jsonrowhr);
				}
				// //System.out.println("array" + jarray);

			} catch (Exception e) {
				//System.out.println("[EXCEPTION IN LOGIN THREATS TABLE DATA : ]" + e);
				e.printStackTrace();
			}
		}

		else {
			try {
				String branch=session.getAttribute("parameter").toString();
				branch=branch.replaceAll(",", "','");
			
			
				Query query=getSession().createSQLQuery("select device_ip from add_device where location IN ('"+branch+"')");
				ArrayList ip5=  (ArrayList) query.list();
				System.out.println("ip list!!!!"+ip5);
				
				int range1 = Integer.parseInt(range);
				int range3 = Integer.parseInt(range2);
				Timestamp timestamp = new Timestamp(System.currentTimeMillis());
				System.out.println("before query execution "+timestamp.toString());
				// //System.out.println("Before Projection List else");
				// Session s = getSession();
				// ip_address,l_param,l_msg,l_source_ip,l_destination_ip,l_source_port,l_destination_port,l_count
				// //System.out.println("s =" + s);
				// Timestamp timestamp1 = new Timestamp(System.currentTimeMillis());
				// //System.out.println(" timing starting query timestamp1 ::"+timestamp1);
				Criteria crit1 = getSession().createCriteria(siem_events_merged_all.class);
				ProjectionList proList1 = Projections.projectionList();
				proList1.add(Projections.property("r_time"));
				proList1.add(Projections.property("ip_address"));
				proList1.add(Projections.property("l_source_ip"));
				proList1.add(Projections.property("l_source_port"));
				proList1.add(Projections.property("l_destination_ip"));
				proList1.add(Projections.property("l_destination_port"));
				proList1.add(Projections.property("l_param"));
				proList1.add(Projections.property("l_value"));
				proList1.add(Projections.property("l_level"));
				proList1.add(Projections.property("l_msg"));
				proList1.add(Projections.property("l_threat"));
				proList1.add(Projections.property("l_level"));
				proList1.add(Projections.property("l_protocol"));
				proList1.add(Projections.property("sr_no"));
				proList1.add(Projections.property("l_date"));
				proList1.add(Projections.property("l_severity"));

				crit1.setProjection(proList1);
				// //System.out.println("param1" + param1);

				String value12 = values.get(1);
				// //System.out.println("The Device Type of else =:- " + value12);
				String[] stringarray11 = value12.split("[~]+");
				int m = Integer.parseInt(stringarray11[0]);
				int d = Integer.parseInt(stringarray11[1]);
				int h = Integer.parseInt(stringarray11[2]);
				// //System.out.println("stringarray[0]dsfsdfsfd" + m + d + h);
				SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
				Calendar c = Calendar.getInstance();
				Date date1 = c.getTime();
				c.setTime(date1);
				// Perform addition/subtraction

				c.add(Calendar.MONTH, -m);
				c.add(Calendar.DATE, -d);
				c.add(Calendar.HOUR, -h);

				// Convert calendar back to Date
				Date currentDatePlusOne = c.getTime();
				crit1.add(Restrictions.in("ip_address", ip5));
				crit1.add(Restrictions.gt("r_time", currentDatePlusOne));
				crit1.add(Restrictions.lt("r_time", date1));
				crit1.addOrder(Order.desc("r_time"));
				
				
				
			
				
				
				
			   ////System.out.println("currentDatePlusOne :: "+currentDatePlusOne);
		//	//System.out.println("date1 :: "+date1);
				crit1.setFirstResult(range1);
				crit1.setMaxResults(range3);

				// crit1.add(Restrictions.ge("l_level", l));
				List<Object[]> lis1 = crit1.list();
				Timestamp timestamp2 = new Timestamp(System.currentTimeMillis());
				System.out.println("after query execution "+timestamp2);
			

				// int sr_no=0;
//				//System.out.println("lis1lis1..."+lis1.toString());
				for (Object[] objects1 : lis1) {

					JSONArray jarray1 = null;
					jarray1 = new JSONArray();
					JSONObject jsonrow = new JSONObject();
					jsonrow.put("date", objects1[0]);
					jsonrow.put("insertionTime", objects1[0]);
					jsonrow.put("ruleDetectionTime", objects1[0]);
					jsonrow.put("severityLevel", objects1[15]);
					jsonrow.put("threatLevel", objects1[11].toString());
//					jsonrow.put("rawmessage", objects1[16].toString());
					if (objects1[6].toString().contains("tcp")) {
						jsonrow.put("protocolType", "TCP");
					} else {
						jsonrow.put("protocolType", "UDP");
					}
					jsonrow.put("ip", objects1[1]);
//				jarray1.put(objects1[0]);
//				jarray1.put(objects1[1]);
					String ip1 = objects1[1].toString();
					String d_type = hm.get(ip1);
					if (d_type == null) {
						jsonrow.put("device", "NA");
						jsonrow.put("branch", "NA");
					} else {
						String[] stringarray = d_type.split("[~]+");
						jsonrow.put("device", stringarray[0]);
						jsonrow.put("branch", stringarray[1]);
					}

					if (objects1[2].toString().equalsIgnoreCase("NA")) {

						jsonrow.put("sourceip", objects1[2].toString());
						// //System.out.println("sourceip == " + objects1[2]);
					} else {
						jsonrow.put("sourceip",
								"<a href='#'   style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewsourceip(\""
										+ objects1[2].toString() + "\")'>" + objects1[2].toString() + "</a>");
					}
					// //System.out.println("source ip:="+ objects1[2]);
					if (objects1[3].toString().contains(",")) {
						jsonrow.put("sourceport", "Multiple ports");
					} else {
						jsonrow.put("sourceport", objects1[3].toString());
					}
					// jsonrow.put("destionip", objects1[4]);
					if (objects1[4].toString().equalsIgnoreCase("NA")) {
						jsonrow.put("destionip", objects1[1]);
					} else {
						jsonrow.put("destionip", objects1[4]);
					}
					if (objects1[5].toString().contains(",")) {
						jsonrow.put("destionport", "Multiple ports");
					} else {
						jsonrow.put("destionport", objects1[5].toString());
					}
					jsonrow.put("rule", objects1[10].toString());
					jsonrow.put("param", objects1[6]);
					// jsonrow.put("value", objects1[7]);
					if (objects1[7] == null || objects1[7].equals(" ")) {
						// //System.out.println("l_value of null=:");

						jsonrow.put("value", "NA");
					} else {

						String pattern = ".*T[^u]\\d+\\..*";
						String pattern1 = ".*T[^u]\\d+";
						// //System.out.println("objects1[7].toString().matches(pattern1):"+objects1[7].toString().matches(pattern1));
						if (objects1[7].toString().matches(pattern) || objects1[7].toString().matches(pattern1)) {
							jsonrow.put("value",
									"<a href='#'  style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
											+ objects1[7].toString() + "\")'>" + objects1[7].toString() + "</a>");
						} else {
							// //System.out.println("NO MATCH");
							jsonrow.put("value", objects1[7].toString());
						}
					}
//					jsonrow.put("count", objects1[8]);
					jsonrow.put("count", "1");
					jsonrow.put("msg", objects1[9]);
					jsonrow.put("action",
							"<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
									+ objects1[1] + "\",\"" + objects1[2] + "\", \"" + objects1[10] + "\",\""
									+ objects1[12] + "\",\"" + objects1[3] + "\",\"" + objects1[4] + "\",\""
									+ objects1[5] + "\",\"" + objects1[6] + "\",\"" + objects1[13] + "\")'>" + '+'
									+ "</a>");
					String isLevel = "";
					if (objects1[11] == null) {
						isLevel = "false";
					} else {
						String level1 = objects1[11].toString();
						// //System.out.println("Integer.parseInt(level1):=" +
						// Double.parseDouble(level1));

						// if (Integer.parseInt(level1) >5) {
						// per= Double.parseDouble(level1)-2;
						// //System.out.println("per:" + per);
						total_per = Double.parseDouble(level1) / 7;
						// //System.out.println("inside level:=" + total_per);
						percentage = (int) (total_per * 100);

					}
					jsonrow.put("level", percentage);
					objects1[14] = "NA";
					if (!objects1[14].toString().equalsIgnoreCase("NA")) {
						// //System.out.println("Insdie values:=" + objects1[14].toString());
						Criteria crit11 = getSession().createCriteria(siem_tip.class);
						ProjectionList proListt1 = Projections.projectionList();
						proListt1.add(Projections.property("data"));
						proListt1.add(Projections.property("IP"));

						crit11.setProjection(proListt1);

						crit11.add(Restrictions.eq("sr_no", Integer.parseInt(objects1[14].toString())));

						List<Object[]> lis11 = crit11.list();
						for (Object[] objects11 : lis11) {
							jsonrow.put("ioc", "Compromised " + objects11[0] + " found in the event.");

						}

					} else {
						jsonrow.put("ioc", "NA");
					}

					Criteria crit11 = getSession().createCriteria(ReputationIpDetails.class);
					ProjectionList proListt1 = Projections.projectionList();
					proListt1.add(Projections.property("blacklistChecks"));
					proListt1.add(Projections.property("vpnDetectionCheck"));
					proListt1.add(Projections.property("reputationScore"));
					proListt1.add(Projections.property("actionTaken"));
					crit11.setProjection(proListt1);
					crit11.add(Restrictions.eq("ipaddress", ip1));
					List<Object[]> lis11 = crit11.list();
					if (lis11.size() != 0) {
						for (Object[] objects11 : lis11) {
							String value123 = objects11[2].toString();
							String score = value123.substring(0, value123.lastIndexOf("%"));
							// //System.out.println("score == " + score);
							jsonrow.put("rulematch", "Yes");
							if (Integer.valueOf(objects1[11].toString()) > 5 && Integer.valueOf(score) > 50) {
								List<Object[]> lis111 = getSession().createSQLQuery(
										"SELECT action_id,action_name from siem_action_for_events WHERE ip_address='"
												+ ip1 + "' AND source_ip='" + objects1[2] + "' AND param='"
												+ objects1[6] + "'")
										.list();
								if (lis111.size() != 0) {
									for (Object[] objects111 : lis111) {
										jsonrow.put("actionTaken",
												"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='actionTakenDetails(\""
														+ objects111[0] + "\")'>" + objects11[3].toString() + " "
														+ objects111[0] + "</a>");
									}
								} else {
									jsonrow.put("actionTaken", "No");
								}
							} else {
								jsonrow.put("actionTaken", "No");
							}
							if (objects1[2].toString().equalsIgnoreCase("NA")) {
								jsonrow.put("scoreReputation", "0");
							} else {
								jsonrow.put("scoreReputation", score);
							}
						}
					} else {
						jsonrow.put("rulematch", "NA");
						jsonrow.put("actionTaken", "NA");
						jsonrow.put("scoreReputation", "NA");
					}
					jsonrow.put("Raw_message", "NA");

					/*
					 * Criteria crit12 = getSession().createCriteria(device_all_syslogs.class);
					 * ProjectionList proListt2 = Projections.projectionList();
					 * proListt1.add(Projections.property("l_rawmsg"));
					 * crit12.setProjection(proListt1); crit12.add(Restrictions.eq("ipaddress",
					 * ip1)); //System.out.println("threat in object 10..."+objects1[10].toString());
					 * crit12.add(Restrictions.eq("l_threat",objects1[10].toString()));
					 * List<Object[]> lis12 = crit12.list(); for (Object[] objects12 : lis12) {
					 * //System.out.println("inside forrrr");
					 * 
					 * }
					 */

					jarray.put(jsonrow);

				}

				// //System.out.println("array" + jarray);

			} catch (Exception e) {
				//System.out.println("[EXCEPTION IN LOGIN THREATS TABLE DATA : ]" + e);
				e.printStackTrace();
			}
		}

		// //System.out.println("jarray og listing::"+jarray);
		return jarray;

	}

	@SuppressWarnings("unchecked")
	public JSONArray barchart(String ip) {
		// //System.out.println("barchartss");
		JSONObject jobj = null;
		JSONArray jarray = null;
		Query query;
		String param = "";
		if (!ip.equalsIgnoreCase("all")) {
			param = " AND ip_address='" + ip + "'";
			//System.out.println("Param1:::::::::    '''''" + param);
			//System.out.println("inside all ::::::::");
		}
		try {
			jarray = new JSONArray();
			Calendar cal = Calendar.getInstance();
			cal.add(Calendar.HOUR, -24);
			Date date = cal.getTime();
			Timestamp timestamp = new Timestamp(System.currentTimeMillis());
			cal.setTime(date);

			DateFormat inFormat2 = new SimpleDateFormat("yyyy-MM-dd hh:mm:ss");
			String date2 = inFormat2.format(date);
			//System.out.println("DB Type:::" + environment.getRequiredProperty("jdbc.url"));
			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {
				query = getSession().createSQLQuery("SELECT CONCAT(h.c_time ,'-', h.c_time+1,'Hr') AS time \n" +

						"                  ,SUM(COALESCE(l_count,0)) AS numberOfItems \n"
						+ "  FROM ( SELECT 0 AS c_time\n" + "         UNION ALL SELECT 1 UNION ALL SELECT 2 \n"
						+ "                         UNION ALL SELECT 3 UNION ALL SELECT 4 \n"
						+ "                 UNION ALL SELECT 5 UNION ALL SELECT 6 \n"
						+ "               UNION ALL SELECT 7 UNION ALL SELECT 8 \n"
						+ "                 UNION ALL SELECT 9 UNION ALL SELECT 10 \n"
						+ "                          UNION ALL SELECT 11 UNION ALL SELECT 12 \n"
						+ "                        UNION ALL SELECT 13 UNION ALL SELECT 14 \n"
						+ "                        UNION ALL SELECT 15 UNION ALL SELECT 16 \n"
						+ "                        UNION ALL SELECT 17 UNION ALL SELECT 18 \n"
						+ "                        UNION ALL SELECT 19 UNION ALL SELECT 20 \n"
						+ "                       UNION ALL SELECT 21 UNION ALL SELECT 22 \n"
						+ "                        UNION ALL SELECT 23 ) AS h \n"
						+ "                        LEFT OUTER \n"
						+ "                          JOIN siem_events_current_stats \n"
						+ "                         ON EXTRACT(HOUR FROM siem_events_current_stats.c_time) = h.c_time \n"

						// " AND siem_events_merged_all.r_time >='" + date2 + "' AND
						// siem_events_merged_all.r_time <='" + timestamp + "' \n"
						/*
						 * "   AND DATE(siem_events_current_stats.c_time) =DATE(CURDATE())\n" + param +
						 * "\n"
						 */
						+ "  GROUP \n" + "  BY h.c_time");
			} else {
				query = getSession().createSQLQuery("SELECT CONCAT(h.c_time ,'-', h.c_time+1,'Hr') AS time \n" +

						"                  ,SUM(COALESCE(l_count,0)) AS numberOfItems \n"
						+ "  FROM ( SELECT 0 AS c_time\n" + "         UNION ALL SELECT 1 UNION ALL SELECT 2 \n"
						+ "                         UNION ALL SELECT 3 UNION ALL SELECT 4 \n"
						+ "                 UNION ALL SELECT 5 UNION ALL SELECT 6 \n"
						+ "               UNION ALL SELECT 7 UNION ALL SELECT 8 \n"
						+ "                 UNION ALL SELECT 9 UNION ALL SELECT 10 \n"
						+ "                          UNION ALL SELECT 11 UNION ALL SELECT 12 \n"
						+ "                        UNION ALL SELECT 13 UNION ALL SELECT 14 \n"
						+ "                        UNION ALL SELECT 15 UNION ALL SELECT 16 \n"
						+ "                        UNION ALL SELECT 17 UNION ALL SELECT 18 \n"
						+ "                        UNION ALL SELECT 19 UNION ALL SELECT 20 \n"
						+ "                       UNION ALL SELECT 21 UNION ALL SELECT 22 \n"
						+ "                        UNION ALL SELECT 23 ) AS h \n"
						+ "                        LEFT OUTER \n"
						+ "                          JOIN siem_events_current_stats \n"

						+ "  ON  DATEPART(HOUR FROM siem_events_current_stats.c_time) = h.c_time \n" /* + */
						// " AND siem_events_merged_all.r_time >='" + date2 + "' AND
						// siem_events_merged_all.r_time <='" + timestamp + "' \n"
						/*
						 * "   AND Convert(date, siem_events_current_stats.c_time) = Convert(date, getdate()) \n"
						 * + param + "\n"
						 */ + "  GROUP \n" + "  BY h.c_time");
			}
			// //System.out.println("query:" + query);
			List<Object[]> lis = query.list();

			// int sr_no = 0;
			for (Object[] objects : lis) {
				jobj = new JSONObject();
				siem_events_merged_all commandList = null;
				commandList = new siem_events_merged_all();
				// //System.out.println("Date :- " + objects[0].toString());
				// //System.out.println("The Time := " + objects[0]);
				// //System.out.println("The Count = " + objects[1]);
//			int count = Integer.parseInt(objects[1]);
//            if (count == 1) {
//                count = 0;
//            }
				jobj.put("Date1", objects[0]);
				jobj.put("Count", objects[1]);

				jarray.put(jobj);

			}
			// //System.out.println("jarray output1" + jarray);
			// out.print(jarray);
		} catch (Exception e) {
			//System.out.println("Exception in system count in datewise details :-" + e);
			e.printStackTrace();
		}
		//System.out.println("jarray === " + jarray);
		return jarray;
	}

//	@Override
//	public JSONArray logreportList(String value, String ip) {
//		// //System.out.println("IP" + DeviceIP);
//		JSONArray jarray = new JSONArray();
//		try {
////				properties = new PropertyReader( getRelativeResourcePath( "application.properties" ) );
////			
////			
////			String numberOfShards  	= properties.read( NUMBER_OF_SHARDS );
////			String numberOfReplicas	= properties.read( NUMBER_OF_REPLICAS );
////			
////			String clusterName 		= properties.read( CLUSTER_NAME );
////			
////			String indexName 		= properties.read( INDEX_NAME );
////			String indexType 		= properties.read( INDEX_TYPE );
////			
////			String ip 				= properties.read( IP );
////			int    port				= Integer.parseInt( properties.read( PORT ) );
//
//			es = new ElasticSearchConnector(Elastic.CLUSTER_NAME, Elastic.IP, Elastic.PORT);
//
//			// check if elastic search cluster is healthy
//			es.isClusterHealthy();
//			JSONArray jarray1 = null;
//			// jarray1 = new JSONArray();
//			// jarray=es.queryResultsWithAgeFilter(indexName, indexType);
//
//			if (value.contains("#")) {
//
//				String val[] = value.split("#");
//				//System.out.println("Value:val[0]:" + val[0]);
//				//System.out.println("Value:val[1]:" + val[1]);
//				String type = val[0];
//				String subType = val[1];
////				if (subType.contains(",")) {
////					subType = "all";
////				}
//				//System.out.println("Subtype value:" + subType);
//				String[] stringarray11 = subType.split("[,]+");
//
////				for (int i1 = 0; i1 < stringarray11.length; i1++) {
////					//System.out.println("stringarray11" + stringarray11[i1]);
//				jarray = es.queryResultsWithAgeFilter(Elastic.INDEX_NAME, Elastic.INDEX_TYPE, stringarray11);
//				// }
//			} else {
//				jarray = es.queryResultsWithAgeFilter(Elastic.INDEX_NAME, Elastic.INDEX_TYPE);
//			}
//			// jarray.put(jarray1);
//		} catch (Exception e) {
//			//System.out.println("[ERROR0 ]+" + e.toString());
//			e.printStackTrace();
//		}
//		return jarray;
//	}

	@Override
	public JSONArray viewAllEventListing4(String value,String ip,String range,String range1,HttpSession session) {
		// TODO Auto-generated method stub

		int percentage = 0;
		double total_per = 0.0;
		double per = 0;
//		//System.out.println("values of evnets getAllEventListing:" + value);
		HashMap<Integer, String> values = DeviceType.values;
		JSONArray jarray = null;
		jarray = new JSONArray();
		HashMap<String, String> hm = DeviceType.hm;
		String param1 = "";
		String param = "";
		if (!ip.equalsIgnoreCase("all")) {
//			//System.out.println("in all");
			param1 = " AND ip_address='" + ip + "'";
			// //System.out.println("Param1::::::::: '''''" + param1);
			// //System.out.println("inside all ::::::::");
		}
		if (value.contains("#")) {
//			//System.out.println("in #");
			String val[] = value.split("#");
			// //System.out.println("Value:val[0]:" + val[0]);
			// //System.out.println("Value:val[1]:" + val[1]);
			String type = val[0];
			String subType = val[1];
//			if (subType.contains(",")) {
//				subType = "all";
//			}
			// //System.out.println("Subtype value:" + subType);
			String[] stringarray11 = subType.split("[,]+");
			for (int i1 = 0; i1 < stringarray11.length; i1++) {
				// //System.out.println("stringarray11" + stringarray11[i1]);
				Criteria crit = getSession().createCriteria(device_all_syslogs.class);
				crit = crit.setProjection(Projections.projectionList().add(Projections.property("r_time"))

						.add(Projections.property("l_param")).add(Projections.property("l_level"))
						.add(Projections.property("l_level")).add(Projections.property("l_date"))
						.add(Projections.property("l_rawmsg")));

				String value1 = values.get(1);
				String[] stringarray1 = value1.split("[~]+");
				int m = Integer.parseInt(stringarray1[0]);
				int d = Integer.parseInt(stringarray1[1]);
				int h = Integer.parseInt(stringarray1[2]);
				SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
				Calendar c = Calendar.getInstance();
				// Date date1 = c.getTime();
				Date dateold = c.getTime();
				c.add(Calendar.SECOND, 10);
				Date date = c.getTime();
				c.setTime(dateold);
				c.add(Calendar.MONTH, -m);
				c.add(Calendar.DATE, -d);
				c.add(Calendar.HOUR, -h);

				// Convert calendar back to Date
				Date currentDatePlusOne = c.getTime();

				crit.add(Restrictions.gt("r_time", currentDatePlusOne));
				crit.add(Restrictions.lt("r_time", date));

				crit.add(Restrictions.eq("l_threat", type));
				crit.add(Restrictions.eq("l_param", stringarray11[i1]));
				List<Object[]> lis = crit.list();
//				//System.out.println("query::: size" + lis.size());
				int conutcheck = 0;
				for (Object[] objects : lis) {

					conutcheck++;
					JSONArray array1 = new JSONArray();
					JSONObject jsonrowfilter = new JSONObject();
					jsonrowfilter.put("date", objects[0]);
					jsonrowfilter.put("insertionTime", objects[0]);
					jsonrowfilter.put("ruleDetectionTime", objects[0]);
					jsonrowfilter.put("severityLevel", objects[15]);
					jsonrowfilter.put("threatLevel", objects[11].toString());
					if (objects[6].toString().contains("tcp")) {
						jsonrowfilter.put("protocolType", "TCP");
					} else {
						jsonrowfilter.put("protocolType", "UDP");
					}
					jsonrowfilter.put("ip", objects[1]);
					String ip1 = objects[1].toString();
					String d_type = hm.get(ip1);
					if (d_type == null) {
						jsonrowfilter.put("device", "NA");
						jsonrowfilter.put("branch", "NA");
					} else {
						String[] stringarray = d_type.split("[~]+");
						jsonrowfilter.put("device", stringarray[0]);
						jsonrowfilter.put("branch", stringarray[1]);
					}

					if (objects[2].toString().equalsIgnoreCase("NA")) {

						jsonrowfilter.put("sourceip", objects[2]);
						//System.out.println("sourceip == " + objects[2]);
					} else {
						jsonrowfilter.put("sourceip",
								"<a href='#' style='color:#60a3e8'   data-target='#modal-editdevice' data-toggle='modal' onclick='viewsourceip(\""
										+ objects[2].toString() + "\")'>" + objects[2].toString() + "</a>");
					}
					if (objects[3].toString().contains(",")) {
						jsonrowfilter.put("sourceport", "Multiple Ports");
					} else {
						jsonrowfilter.put("sourceport", objects[3]);
					}

					if (objects[4].toString().equalsIgnoreCase("NA")) {
						jsonrowfilter.put("destionip", objects[1]);
					} else {
						jsonrowfilter.put("destionip", objects[4]);
					}

					if (objects[5].toString().contains(",")) {
						jsonrowfilter.put("destionport", "Multiple Ports");
					} else {
						jsonrowfilter.put("destionport", objects[5]);
					}
					jsonrowfilter.put("rule", objects[10]);
					jsonrowfilter.put("param", objects[6]);
					if (objects[7] == null || objects[7].equals(" ")) {
						jsonrowfilter.put("value", "NA");
					} else {
						String pattern = ".*T[^u]\\d+\\..*";
						String pattern1 = ".*T[^u]\\d+";
						if (objects[7].toString().matches(pattern) || objects[7].toString().matches(pattern1)) {
							jsonrowfilter.put("value",
									"<a href='#'  style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
											+ objects[7].toString() + "\")'>" + objects[7].toString() + "</a>");
						} else {
							jsonrowfilter.put("value", objects[7].toString());
						}
					}
					jsonrowfilter.put("count", objects[8]);
					jsonrowfilter.put("msg", objects[9]);
					jsonrowfilter.put("action",
							"<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
									+ objects[1] + "\",\"" + objects[2] + "\", \"" + objects[10] + "\",\"" + objects[12]
									+ "\",\"" + objects[3] + "\",\"" + objects[4] + "\",\"" + objects[5] + "\",\""
									+ objects[6] + "\",\"" + objects[13] + "\")'>" + '+' + "</a>");
					String isLevel = "";
					if (objects[11] == null) {
						isLevel = "false";
					} else {
						String level1 = objects[11].toString();
						total_per = Double.parseDouble(level1) / 7;
						percentage = (int) (total_per * 100);
					}
					jsonrowfilter.put("level", percentage);
					if (!objects[14].toString().equalsIgnoreCase("NA")) {
						// //System.out.println("Insdie values:="+objects[14].toString());
						Criteria crit1 = getSession().createCriteria(siem_tip.class);
						ProjectionList proListt1 = Projections.projectionList();
						proListt1.add(Projections.property("data"));
						proListt1.add(Projections.property("IP"));
						crit1.setProjection(proListt1);
						crit1.add(Restrictions.eq("sr_no", Integer.parseInt(objects[14].toString())));
						List<Object[]> lis11 = crit1.list();
						for (Object[] objects11 : lis11) {
							//System.out.println("objects11[0] of tipip=" + objects11[0]);
							jsonrowfilter.put("ioc", "Compromised " + objects11[0] + " found in the event.");
						}
					} else {
						jsonrowfilter.put("ioc", "NA");
					}

					Criteria crit1 = getSession().createCriteria(ReputationIpDetails.class);
					ProjectionList proListt1 = Projections.projectionList();
					proListt1.add(Projections.property("blacklistChecks"));
					proListt1.add(Projections.property("vpnDetectionCheck"));
					proListt1.add(Projections.property("reputationScore"));
					proListt1.add(Projections.property("actionTaken"));
					crit1.setProjection(proListt1);
					crit1.add(Restrictions.eq("ipaddress", ip1));
					List<Object[]> lis11 = crit1.list();
					if (lis11.size() != 0) {
						for (Object[] objects11 : lis11) {
							String value123 = objects11[2].toString();
							String score = value123.substring(0, value123.lastIndexOf("%"));
							//System.out.println("score == " + score);
							jsonrowfilter.put("rulematch", "Yes");
							if (Integer.valueOf(objects[11].toString()) > 5 && Integer.valueOf(score) > 50) {
								List<Object[]> list111 = getSession().createSQLQuery(
										"SELECT action_id,action_name from siem_action_for_events WHERE ip_address='"
												+ ip1 + "' AND source_ip='" + objects[2] + "' AND param='" + objects[6]
												+ "'")
										.list();
								if (list111.size() != 0) {
									for (Object[] objects111 : list111) {
										jsonrowfilter.put("actionTaken",
												"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='actionTakenDetails(\""
														+ objects111[0] + "\")'>" + objects11[3].toString() + " "
														+ objects111[0] + "</a>");
									}
								} else {
									jsonrowfilter.put("actionTaken", "No");
								}
							} else {
								jsonrowfilter.put("actionTaken", "No");
							}
							if (objects[2].toString().equalsIgnoreCase("NA")) {
								jsonrowfilter.put("scoreReputation", "0");
							} else {
								jsonrowfilter.put("scoreReputation", score);
							}
						}
					} else {
						jsonrowfilter.put("rulematch", "NA");
						jsonrowfilter.put("actionTaken", "NA");
						jsonrowfilter.put("scoreReputation", "NA");
					}
					jsonrowfilter.put("Raw_message", objects[16]);
					jarray.put(jsonrowfilter);

				}

//				//System.out.println("counttteerr # :::::>>  " + conutcheck + "jsonlenth :::::>>  " + jarray.length());

			}

		} else if (value.contains("Hr")) {
			String val[] = value.split(" ");
			String hour = val[0];
			String hoursplit[] = hour.split("-");
			String fromHour = hoursplit[0];
			String toHour = hoursplit[1];
			String toHour1 = toHour.replace("Hr", "");
			////System.out.println("From Hour: " + fromHour + "To Hour: " + toHour1);
			////System.out.println("in hr");
			try {
				// //System.out.println("Before Projection List ");
				Session s = getSession();
				// ip_address,l_param,l_msg,l_source_ip,l_destination_ip,l_source_port,l_destination_port,l_count
				// //System.out.println("s =" + s);
				Criteria crit = getSession().createCriteria(device_all_syslogs.class);
				ProjectionList proList = Projections.projectionList();
				proList.add(Projections.property("r_time"));
				proList.add(Projections.property("ip_address"));
				proList.add(Projections.property("l_source_ip"));
				proList.add(Projections.property("l_source_port"));
				proList.add(Projections.property("l_destination_ip"));
				proList.add(Projections.property("l_destination_port"));
				proList.add(Projections.property("l_param"));
				proList.add(Projections.property("l_value"));
				proList.add(Projections.property("l_level"));
				proList.add(Projections.property("l_msg"));
				proList.add(Projections.property("l_threat"));
				proList.add(Projections.property("l_level"));
				proList.add(Projections.property("l_protocol"));
				proList.add(Projections.property("sr_no"));
				proList.add(Projections.property("l_date"));
				proList.add(Projections.property("l_severity"));
				proList.add(Projections.property("l_rawmsg"));

				crit.setProjection(proList);
				// //System.out.println("param1"+param1);
				// String s1="DATE(r_time) = DATE(CURDATE())";
				// //System.out.println("s1"+s1);
				// //System.out.println("DB Type:::" +
				// environment.getRequiredProperty("jdbc.url"));
				String DBType = environment.getRequiredProperty("jdbc.url");
				if (DBType.contains("mysql")) {
					crit.add(Restrictions.sqlRestriction("DATE(r_time) = DATE(CURDATE())"));

					crit.add(Restrictions.sqlRestriction("HOUR(r_time) = '" + fromHour + "'"));
				} else {
					crit.add(Restrictions.sqlRestriction("Convert(date,r_time,103) = Convert(date, GETDATE(),103)"));
					crit.add(Restrictions.sqlRestriction("DATEPART(HOUR,r_time) = '" + fromHour + "'"));
				}
				// " + param1 + "
				// crit.add(Restrictions.sqlRestriction(param1));
				List<Object[]> lis = crit.list();
				int conutcheck = 0;

				// int sr_no=0;
				for (Object[] objects : lis) {
					conutcheck++;

					JSONArray jarray1 = null;
					jarray1 = new JSONArray();
					JSONObject jsonrowhr = new JSONObject();
					jsonrowhr.put("date", objects[0]);
					jsonrowhr.put("insertionTime", objects[0]);
					jsonrowhr.put("ruleDetectionTime", objects[0]);
					jsonrowhr.put("severityLevel", objects[15]);
					jsonrowhr.put("threatLevel", objects[11].toString());
					if (objects[6].toString().contains("tcp")) {
						jsonrowhr.put("protocolType", "TCP");
					} else {
						jsonrowhr.put("protocolType", "UDP");
					}

					jsonrowhr.put("ip", objects[1]);
					// jarray1.put(objects[0]);
					// jarray1.put(objects[1]);
					String ip1 = objects[1].toString();
					String d_type = hm.get(ip1);
					if (d_type == null) {
						jsonrowhr.put("device", "NA");
						jsonrowhr.put("branch", "NA");
					} else {
						String[] stringarray = d_type.split("[~]+");
						jsonrowhr.put("device", stringarray[0]);
						jsonrowhr.put("branch", stringarray[1]);
					}

					// jsonrowhr.put("sourceip", objects[2]);
					if (objects[2].toString().equalsIgnoreCase("NA")) {

						jsonrowhr.put("sourceip", objects[2].toString());
//						//System.out.println("sourceip == " + objects[2]);
					} else {
						jsonrowhr.put("sourceip",
								"<a href='#'   style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewsourceip(\""
										+ objects[2].toString() + "\")'>" + objects[2].toString() + "</a>");
					}
					// array1.put(stringarray[0]);
					// array1.put(stringarray[1]);
					// array1.put(d_type);

					// array1.put(objects[2].toString());
					if (objects[3].toString().contains(",")) {
						jsonrowhr.put("sourceport", "Multiple Ports");
					} else {
						jsonrowhr.put("sourceport", objects[3]);
					}

					// jsonrowhr.put("destionip", objects[4]);
					if (objects[4].toString().equalsIgnoreCase("NA")) {
						jsonrowhr.put("destionip", objects[1]);
					} else {
						jsonrowhr.put("destionip", objects[4]);
					}

					if (objects[5].toString().contains(",")) {
						jsonrowhr.put("destionport", "Multiple Ports");
					} else {
						jsonrowhr.put("destionport", objects[5]);
					}
					jsonrowhr.put("rule", objects[10]);
					jsonrowhr.put("param", objects[6]);

					if (objects[7] == null || objects[7].equals(" ")) {
						//System.out.println("l_value of null=:");

						jsonrowhr.put("value", "NA");
					} else {
						String pattern = ".*T[^u]\\d+\\..*";
						// String line = "Order QT300. Now!";
						String pattern1 = ".*T[^u]\\d+";
						// //System.out.println("objects1[7].toString().matches(pattern1):"+objects1[7].toString().matches(pattern1));
						if (objects[7].toString().matches(pattern) || objects[7].toString().matches(pattern1)) {
							jsonrowhr.put("value",
									"<a href='#'  style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
											+ objects[7].toString() + "\")'>" + objects[7].toString() + "</a>");
						} else {
							// //System.out.println("NO MATCH");
							jsonrowhr.put("value", objects[7].toString());
						}
//					if (objects[7].toString().startsWith("T")) {
//						jsonrowhr.put("value",
//								"<a href='#'    style='color:#60a3e8' data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
//										+ objects[7].toString() + "\")'>" + objects[7].toString() + "</a>");
//					} else {
//						jsonrowhr.put("value", objects[7].toString());
//					}
					}
					jsonrowhr.put("count", objects[8]);
					jsonrowhr.put("msg", objects[9]);
					jsonrowhr.put("action",
							"<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
									+ objects[1] + "\",\"" + objects[2] + "\", \"" + objects[10] + "\",\"" + objects[12]
									+ "\",\"" + objects[3] + "\",\"" + objects[4] + "\",\"" + objects[5] + "\",\""
									+ objects[6] + "\",\"" + objects[13] + "\")'>" + '+' + "</a>");
//					jsonrowhr.put("action",
//							"<a href='#'  data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
//									+ objects[1] + "\",\"" + objects[2] + "\", \"" + objects[10] + "\",\"" + objects[12]
//									+ "\",\"" + objects[3] + "\",\"" + objects[13] + "\")'>" + '+' + "</a>");
					String isLevel = "";
					if (objects[11] == null) {
						isLevel = "false";
					} else {
						String level1 = objects[11].toString();
						// //System.out.println("Integer.parseInt(level1):=" +
						// Double.parseDouble(level1));

						// if (Integer.parseInt(level1) >5) {
						// per= Double.parseDouble(level1)-2;
						// //System.out.println("per:" + per);
						total_per = Double.parseDouble(level1) / 7;
						// //System.out.println("inside level:=" + total_per);
						percentage = (int) (total_per * 100);

					}
					jsonrowhr.put("level", percentage);
					if (!objects[14].toString().equalsIgnoreCase("NA")) {
						// //System.out.println("Insdie values:="+objects[14].toString());
						Criteria crit1 = getSession().createCriteria(siem_tip.class);
						ProjectionList proListt1 = Projections.projectionList();
						proListt1.add(Projections.property("data"));
						proListt1.add(Projections.property("IP"));

						crit1.setProjection(proListt1);

						crit1.add(Restrictions.eq("sr_no", Integer.parseInt(objects[14].toString())));

						List<Object[]> lis11 = crit1.list();
						for (Object[] objects11 : lis11) {
							// if(objects11[0].equals(srip11)) {
							// jsonrow.put("domain_ip", objects11[0]);
							// //System.out.println("objects11[0] of tipip="+objects11[0]);
							jsonrowhr.put("ioc", "Compromised " + objects11[0] + " found in the event.");

						}

					} else {
						jsonrowhr.put("ioc", "NA");
					}

					Criteria crit1 = getSession().createCriteria(ReputationIpDetails.class);
					ProjectionList proListt1 = Projections.projectionList();
					proListt1.add(Projections.property("blacklistChecks"));
					proListt1.add(Projections.property("vpnDetectionCheck"));
					proListt1.add(Projections.property("reputationScore"));
					proListt1.add(Projections.property("actionTaken"));
					crit1.setProjection(proListt1);
					crit1.add(Restrictions.eq("ipaddress", ip1));
					List<Object[]> lis11 = crit1.list();
					if (lis11.size() != 0) {
						for (Object[] objects11 : lis11) {
							String value123 = objects11[2].toString();
							String score = value123.substring(0, value123.lastIndexOf("%"));
							//System.out.println("score == " + score);
							jsonrowhr.put("rulematch", "Yes");
							if (Integer.valueOf(objects[11].toString()) > 5 && Integer.valueOf(score) > 50) {
								List<Object[]> lis111 = getSession().createSQLQuery(
										"SELECT action_id,action_name from siem_action_for_events WHERE ip_address='"
												+ ip1 + "' AND source_ip='" + objects[2] + "' AND param='" + objects[6]
												+ "'")
										.list();
								if (lis111.size() != 0) {
									for (Object[] objects111 : lis111) {
										jsonrowhr.put("actionTaken",
												"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='actionTakenDetails(\""
														+ objects111[0] + "\")'>" + objects11[3].toString() + " "
														+ objects111[0] + "</a>");
									}
								} else {
									jsonrowhr.put("actionTaken", "No");
								}
							} else {
								jsonrowhr.put("actionTaken", "No");
							}
							if (objects[2].toString().equalsIgnoreCase("NA")) {
								jsonrowhr.put("scoreReputation", "0");
							} else {
								jsonrowhr.put("scoreReputation", score);
							}
						}
					} else {
						jsonrowhr.put("rulematch", "NA");
						jsonrowhr.put("actionTaken", "NA");
						jsonrowhr.put("scoreReputation", "NA");
					}
					jsonrowhr.put("Raw_message", objects[16]);

					jarray.put(jsonrowhr);
				}
				// //System.out.println("array" + jarray);
//				//System.out.println("counttteerr hr :::::>>  " + conutcheck + "jsonlenth :::::>>  " + jarray.length());

			} catch (Exception e) {
				//System.out.println("[EXCEPTION IN LOGIN THREATS TABLE DATA : ]" + e);
				e.printStackTrace();
			}
		}

		else {
			try {
				String branch=session.getAttribute("parameter").toString();
				branch=branch.replaceAll(",", "','");
			
				Query query=getSession().createSQLQuery("select device_ip from add_device where location IN ('"+branch+"')");
				ArrayList ip5=  (ArrayList) query.list();
				System.out.println("ip list!!!!"+ip5);
				
				
				int range22 = Integer.parseInt(range);
				int range33 = Integer.parseInt(range1);
//				//System.out.println("Before Projection List else");
//				//System.out.println("in hr else");
				Session s = getSession();
				// ip_address,l_param,l_msg,l_source_ip,l_destination_ip,l_source_port,l_destination_port,l_count
				// //System.out.println("s =" + s);
				Criteria crit1 = getSession().createCriteria(device_all_syslogs.class);
				ProjectionList proList1 = Projections.projectionList();
				proList1.add(Projections.property("r_time"));
				proList1.add(Projections.property("ip_address"));
				proList1.add(Projections.property("l_source_ip"));
				proList1.add(Projections.property("l_source_port"));
				proList1.add(Projections.property("l_destination_ip"));
				proList1.add(Projections.property("l_destination_port"));
				proList1.add(Projections.property("l_param"));
				proList1.add(Projections.property("l_value"));
				proList1.add(Projections.property("l_level"));
				proList1.add(Projections.property("l_msg"));
				proList1.add(Projections.property("l_threat"));
				proList1.add(Projections.property("l_level"));
				proList1.add(Projections.property("l_protocol"));
				proList1.add(Projections.property("sr_no"));
				proList1.add(Projections.property("l_date"));
				proList1.add(Projections.property("l_severity"));
				proList1.add(Projections.property("l_rawmsg"));

				crit1.setProjection(proList1);
				////System.out.println("param1" + param1);

				String value12 = values.get(1);
				////System.out.println("The Device Type of else  =:- " + value12);
				String[] stringarray11 = value12.split("[~]+");
				
				int m = Integer.parseInt(stringarray11[0]);
				int d = Integer.parseInt(stringarray11[1]);
				int h = Integer.parseInt(stringarray11[2]);
				////System.out.println("stringarray[0]dsfsdfsfd" + m + d + h);
				SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
				Calendar c = Calendar.getInstance();
				// Date date1 = c.getTime();
				Date dateold = c.getTime();
				c.add(Calendar.SECOND, 10);
				Date date = c.getTime();
				c.setTime(dateold);
				// Perform addition/subtraction

				c.add(Calendar.MONTH, -m);
				c.add(Calendar.DATE, -d);
				c.add(Calendar.HOUR, -h);

				// Convert calendar back to Date
			
				System.out.println("date lt ::"+date);
				Date currentDatePlusOne = c.getTime();
				System.out.println("currentDatePlusOne  gt::"+currentDatePlusOne);
				crit1.add(Restrictions.in("ip_address", ip5));
				crit1.add(Restrictions.gt("r_time", currentDatePlusOne));
				crit1.add(Restrictions.lt("r_time", date));
				crit1.addOrder(Order.desc("r_time"));
				
				crit1.setFirstResult(range22);
				crit1.setMaxResults(range33);
				////System.out.println("currentDatePlusOne ::.."+currentDatePlusOne);
				////System.out.println("date ...::"+date);
				List<Object[]> lis1 = crit1.list();

				// int sr_no=0;
//				//System.out.println("lis1lis1..."+lis1.toString());
				int conutcheck = 0;
				for (Object[] objects1 : lis1) {
					conutcheck++;

					JSONArray jarray1 = null;
					jarray1 = new JSONArray();
					JSONObject jsonrow = new JSONObject();
					jsonrow.put("date", objects1[0]);
					jsonrow.put("insertionTime", objects1[0]);
					jsonrow.put("ruleDetectionTime", objects1[0]);
					jsonrow.put("severityLevel", objects1[15]);
					jsonrow.put("threatLevel", objects1[11].toString());
//					jsonrow.put("rawmessage", objects1[16].toString());
					if (objects1[6].toString().contains("tcp")) {
						jsonrow.put("protocolType", "TCP");
					} else {
						jsonrow.put("protocolType", "UDP");
					}
					jsonrow.put("ip", objects1[1]);
//				jarray1.put(objects1[0]);
//				jarray1.put(objects1[1]);
					String ip1 = objects1[1].toString();
					String d_type = hm.get(ip1);
					if (d_type == null) {
						jsonrow.put("device", "NA");
						jsonrow.put("branch", "NA");
					} else {
						String[] stringarray = d_type.split("[~]+");
						jsonrow.put("device", stringarray[0]);
						jsonrow.put("branch", stringarray[1]);
					}

					if (objects1[2] == null || objects1[2].toString().equalsIgnoreCase("NA")) {
						jsonrow.put("sourceip", "NA");
//						//System.out.println("sourceip == " + objects1[2]);
					} else {
						jsonrow.put("sourceip",
								"<a href='#'   style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewsourceip(\""
										+ objects1[2].toString() + "\")'>" + objects1[2].toString() + "</a>");
					}
					// //System.out.println("source ip:="+ objects1[2]);
					if (objects1[3].toString().contains(",")) {
						jsonrow.put("sourceport", "Multiple ports");
					} else {
						jsonrow.put("sourceport", objects1[3].toString());
					}
					// jsonrow.put("destionip", objects1[4]);
					if (objects1[4] == null || objects1[4].toString().equalsIgnoreCase("NA")) {
						jsonrow.put("destionip", objects1[1]);
					} else {
						jsonrow.put("destionip", objects1[4]);
					}
					if (objects1[5].toString().contains(",")) {
						jsonrow.put("destionport", "Multiple ports");
					} else {
						jsonrow.put("destionport", objects1[5].toString());
					}
					jsonrow.put("rule", objects1[10].toString());
					jsonrow.put("param", objects1[6]);
					// jsonrow.put("value", objects1[7]);
					if (objects1[7] == null || objects1[7].equals(" ")) {
					//	//System.out.println("l_value of null=:");

						jsonrow.put("value", "NA");
					} else {

						String pattern = ".*T[^u]\\d+\\..*";
						String pattern1 = ".*T[^u]\\d+";
						// //System.out.println("objects1[7].toString().matches(pattern1):"+objects1[7].toString().matches(pattern1));
						if (objects1[7].toString().matches(pattern) || objects1[7].toString().matches(pattern1)) {
							jsonrow.put("value",
									"<a href='#'  style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
											+ objects1[7].toString() + "\")'>" + objects1[7].toString() + "</a>");
						} else {
							// //System.out.println("NO MATCH");
							jsonrow.put("value", objects1[7].toString());
						}
					}
//					jsonrow.put("count", objects1[8]);
					jsonrow.put("count", "1");
					jsonrow.put("msg", objects1[9]);
					jsonrow.put("action",
							"<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
									+ objects1[1] + "\",\"" + objects1[2] + "\", \"" + objects1[10] + "\",\""
									+ objects1[12] + "\",\"" + objects1[3] + "\",\"" + objects1[4] + "\",\""
									+ objects1[5] + "\",\"" + objects1[6] + "\",\"" + objects1[13] + "\")'>" + '+'
									+ "</a>");
					String isLevel = "";
					if (objects1[11] == null) {
						isLevel = "false";
					} else {
						String level1 = objects1[11].toString();
						// //System.out.println("Integer.parseInt(level1):=" +
						// Double.parseDouble(level1));

						// if (Integer.parseInt(level1) >5) {
						// per= Double.parseDouble(level1)-2;
						// //System.out.println("per:" + per);
						total_per = Double.parseDouble(level1) / 7;
						// //System.out.println("inside level:=" + total_per);
						percentage = (int) (total_per * 100);

					}
					jsonrow.put("level", percentage);
					objects1[14] = "NA";
					if (!objects1[14].toString().equalsIgnoreCase("NA")) {
						////System.out.println("Insdie values:=" + objects1[14].toString());
						Criteria crit11 = getSession().createCriteria(siem_tip.class);
						ProjectionList proListt1 = Projections.projectionList();
						proListt1.add(Projections.property("data"));
						proListt1.add(Projections.property("IP"));

						crit11.setProjection(proListt1);

						crit11.add(Restrictions.eq("sr_no", Integer.parseInt(objects1[14].toString())));

						List<Object[]> lis11 = crit11.list();
						for (Object[] objects11 : lis11) {
							jsonrow.put("ioc", "Compromised " + objects11[0] + " found in the event.");

						}

					} else {
						jsonrow.put("ioc", "NA");
					}
					////System.out.println("ip1 ::::" + ip1);
					Criteria crit11 = getSession().createCriteria(ReputationIpDetails.class);
					ProjectionList proListt1 = Projections.projectionList();
					proListt1.add(Projections.property("blacklistChecks"));
					proListt1.add(Projections.property("vpnDetectionCheck"));
					proListt1.add(Projections.property("reputationScore"));
					proListt1.add(Projections.property("actionTaken"));
					crit11.setProjection(proListt1);
					crit11.add(Restrictions.eq("ipaddress", ip1));
					List<Object[]> lis11 = crit11.list();
					if (lis11.size() != 0) {
						for (Object[] objects11 : lis11) {
							String value123 = objects11[2].toString();
							String score = value123.substring(0, value123.lastIndexOf("%"));
							////System.out.println("score == " + score);
							jsonrow.put("rulematch", "Yes");
							if (Integer.valueOf(objects1[11].toString()) > 5 && Integer.valueOf(score) > 50) {
								List<Object[]> lis111 = getSession().createSQLQuery(
										"SELECT action_id,action_name from siem_action_for_events WHERE ip_address='"
												+ ip1 + "' AND source_ip='" + objects1[2] + "' AND param='"
												+ objects1[6] + "'")
										.list();
								if (lis111.size() != 0) {
									for (Object[] objects111 : lis111) {
										jsonrow.put("actionTaken",
												"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='actionTakenDetails(\""
														+ objects111[0] + "\")'>" + objects11[3].toString() + " "
														+ objects111[0] + "</a>");
									}
								} else {
									jsonrow.put("actionTaken", "No");
								}
							} else {
								jsonrow.put("actionTaken", "No");
							}
							if (objects1[2].toString().equalsIgnoreCase("NA")) {
								jsonrow.put("scoreReputation", "0");
							} else {
								jsonrow.put("scoreReputation", score);
							}
						}
					} else {
						jsonrow.put("rulematch", "NA");
						jsonrow.put("actionTaken", "NA");
						jsonrow.put("scoreReputation", "NA");
					}
					jsonrow.put("Raw_message", objects1[16]);

					/*
					 * Criteria crit12 = getSession().createCriteria(device_all_syslogs.class);
					 * ProjectionList proListt2 = Projections.projectionList();
					 * proListt1.add(Projections.property("l_rawmsg"));
					 * crit12.setProjection(proListt1); crit12.add(Restrictions.eq("ipaddress",
					 * ip1)); //System.out.println("threat in object 10..."+objects1[10].toString());
					 * crit12.add(Restrictions.eq("l_threat",objects1[10].toString()));
					 * List<Object[]> lis12 = crit12.list(); for (Object[] objects12 : lis12) {
					 * //System.out.println("inside forrrr");
					 * 
					 * }
					 */

					jarray.put(jsonrow);

				}
//				//System.out.println("counttteerr :::::>>  " + conutcheck + "jsonlenth :::::>>  " + jarray.length());

				// //System.out.println("array" + jarray);

			} catch (Exception e) {
				//System.out.println("[EXCEPTION IN LOGIN THREATS TABLE DATA : ]" + e);
				e.printStackTrace();
			}
		}
		////System.out.println("jarray :::::>>  " + jarray);
		return jarray;

	}

	@Override
	public JSONArray loginfomodal(String ip, String sr_no1) {

		// //System.out.println("Inside ips:=" + ip);
		// //System.out.println("Inside rules:-" + rule);
		HashMap<Integer, String> values = DeviceType.values;
		HashMap<Integer, String> l_level = DeviceType.l_level;
		JSONArray array = new JSONArray();
		JSONArray array11 = new JSONArray();
		// //System.out.println("Inside the getthreaViewer ...!!!");
		String types = "";
		int percentage = 0;
		double total_per = 0.0;
		double per = 0;
       
         int SR_NO = Integer.parseInt(sr_no1);
		String sr_no = null;
		// HashMap<String, List<String>>hm = null;

		try {
			HashMap<String, String> hm = DeviceType.hm;
			// System.out.println("Before Projection List ");
			Session s = getSession();

			Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
			ProjectionList proListt = Projections.projectionList();
			proListt.add(Projections.property("r_time"));
			proListt.add(Projections.property("ip_address"));

			proListt.add(Projections.property("l_source_ip"));
			proListt.add(Projections.property("l_destination_ip"));
			proListt.add(Projections.property("l_param"));
			proListt.add(Projections.property("l_value"));
			proListt.add(Projections.property("l_msg"));
			proListt.add(Projections.property("l_count"));
			proListt.add(Projections.property("l_threat"));
			proListt.add(Projections.property("l_facility"));
			proListt.add(Projections.property("l_severity"));
			proListt.add(Projections.property("l_protocol"));
			proListt.add(Projections.property("l_destination_port"));
			proListt.add(Projections.property("l_level"));
			proListt.add(Projections.property("sr_no"));
			proListt.add(Projections.property("l_source_port"));
			proListt.add(Projections.property("r_time"));
			proListt.add(Projections.property("ip_address"));

			// proList.add(Projections.property("l_datasource"));

			crit.setProjection(proListt);

			List<Siem_alert_card_flag> lis = getSession().createQuery("from Siem_alert_card_flag").list();

			// System.out.println("datalist ::: " + lis);

			if (lis.isEmpty()) {

			} else {
				for (Siem_alert_card_flag user_details : lis) {
					sr_no = user_details.getCard_Sr_no();
					//System.out.println("srno from Card_Sr_no ::: " + sr_no);
					crit.add(Restrictions.not(Restrictions.eq("sr_no", Integer.parseInt(sr_no))));
				}
			}

			String value = values.get(1);
			String l_level70 = l_level.get(1);
			// //System.out.println("The Device Type of velaues=:- " + value);

			String[] stringarray1 = value.split("[~]+");
			int m = Integer.parseInt(stringarray1[0]);
			int d = Integer.parseInt(stringarray1[1]);
			int h = Integer.parseInt(stringarray1[2]);
			// //System.out.println("stringarray[0]" + m + d + h);

			String[] stringarray222 = l_level70.split("[~]+");

			String l = stringarray222[0];
			String p = stringarray222[1];

			/*
			 * String l = stringarray222[0]; String p = stringarray222[1];
			 */
			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

			// //System.out.println("Current Date " + dateFormat.format(date1));
			Calendar c = Calendar.getInstance();

			Date dateold = c.getTime();
			c.add(Calendar.SECOND, 10);
			Date date = c.getTime();
			// Date date1 = c.getTime();
			c.setTime(dateold);
			// Perform addition/subtraction

			c.add(Calendar.MONTH, -m);
			c.add(Calendar.DATE, -d);
			c.add(Calendar.HOUR, -h);

			// Convert calendar back to Date
			Date currentDatePlusOne = c.getTime();

			// //System.out.println("Updated Datevccxzcz " +
			// dateFormat.format(currentDatePlusOne));
			
			
		//	System.out.println("currentDatePlusOne gt::" + currentDatePlusOne);
			//System.out.println("date lt::" + date);
			crit.add(Restrictions.gt("r_time", currentDatePlusOne));
			crit.add(Restrictions.lt("r_time", date));
			crit.add(Restrictions.ge("l_level", l));
			crit.add(Restrictions.eq("sr_no",SR_NO));
			crit.add(Restrictions.eq("l_flag", "false"));

			if (!ip.equalsIgnoreCase("all")) {

				// //System.out.println("inside ip");
				crit.add(Restrictions.eq("ip_address", ip));

			}

			List<Object[]> lis1 = crit.list();
			for (Object[] objects1 : lis1) {
				String name = "";
				String id = "";
				JSONArray array1 = null;
				array1 = new JSONArray();
				siem_events_merged_all commandList1 = null;
				commandList1 = new siem_events_merged_all();
				commandList1.setL_param(objects1[4].toString());
				commandList1.setL_value(objects1[5].toString());
				JSONObject jsonrow = new JSONObject();
				jsonrow.put("date", objects1[0]);
				jsonrow.put("ip", objects1[1]);
				// array1.put(objects1[0]);

				// array1.put(objects1[1]);

				String ip11 = objects1[1].toString();

				String d_type = hm.get(ip11);
				// //System.out.println("The Device Type =:- " + d_type);
				if (d_type == null) {
					jsonrow.put("device", "NA");
					jsonrow.put("branch", "NA");
				} else {
					String[] stringarray = d_type.split("[~]+");
					jsonrow.put("device", stringarray[0]);
					jsonrow.put("branch", stringarray[1]);
				}

				if (objects1[2].toString().equalsIgnoreCase("NA")) {
					jsonrow.put("sourceip", objects1[2].toString());
				} else {
					jsonrow.put("sourceip",objects1[2].toString());
				}
				jsonrow.put("destionip", objects1[3]);
				jsonrow.put("rule", objects1[8]);
				jsonrow.put("param", objects1[4]);

				String pattern = ".*T[^u]\\d+\\..*";
				String pattern1 = ".*T[^u]\\d+";
				// //System.out.println("objects1[7].toString().matches(pattern1):"+objects1[7].toString().matches(pattern1));
				if (objects1[5].toString().matches(pattern) || objects1[5].toString().matches(pattern1)) {
					jsonrow.put("value",
							"<a href='#'  style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
									+ objects1[5].toString() + "\")'>" + objects1[5].toString() + "</a>");
				} else {
					// //System.out.println("NO MATCH");
					jsonrow.put("value", objects1[5].toString());
				}

				jsonrow.put("count", objects1[7]);
				jsonrow.put("msg", objects1[6]);
				jsonrow.put("Sr_no", objects1[14]);

				String value2 = commandList1.getL_value().replace("\\", "\\\\");
				String msg = "";
//				jsonrow.put("action",
//						"<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
//								+ objects1[1] + "\",\"" + objects1[2] + "\", \"" + objects1[8] + "\",\"" + objects1[11]
//								+ "\",\"" + objects1[15] + "\",\"" + objects1[3] + "\",\"" + objects1[12] + "\",\""
//								+ objects1[5] + "\",\"" + objects1[14] + "\")'>" + '+' + "</a>");
//				jsonrow.put("action",
//						"<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
//								+ objects1[1] + "\",\"" + objects1[2] + "\", \"" + objects1[8] + "\",\"" + objects1[11]
//								+ "\",\"" + objects1[15] + "\",\"" + objects1[14] + "\")'>" + '+' + "</a>");

				String level1;
				String isLevel = "";
				if (objects1[13] == null || objects1[13] == " ") {
					// //System.out.println("inside null");
					level1 = "0";
					isLevel = "false";
				} else {
					level1 = objects1[13].toString();

					total_per = Double.parseDouble(level1) / 8;

					percentage = (int) (total_per * 100);

				}

				jsonrow.put("level", percentage);

				array11.put(jsonrow);

			}
			// //System.out.println("sout for all laert data :::: " + array11);

		} catch (Exception e) {
			// //System.out.println("Exception in getListing2 method: " + e);
			e.printStackTrace();
		}
	//System.out.println("jsonarray for list" + array11);
		return array11;

	}

	@Override
	public JSONArray logreportList(String value, String ip) {
		// TODO Auto-generated method stub
		return null;
	}

	public JSONArray searchDAO(String query) {
		JSONArray arr2 = null;

		JSONObject ob = null;
		JSONArray arr = null;

		String LogofSource = null;
		List<String> alleventdata = null;
		try {
//			
			arr = new JSONArray();
//			String username = "elastic"; // Replace with your Elasticsearch username
//			String password = "elastic"; // Replace with your Elasticsearch password
//
//			RestClientBuilder builder1 = RestClient.builder(new HttpHost("192.168.0.48", 9200, "http"))
//					.setHttpClientConfigCallback(httpClientBuilder -> {
//						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
//						credentialsProvider.setCredentials(AuthScope.ANY,
//								new UsernamePasswordCredentials(username, password));
//						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
//					});

//			String connection = ConnectionElastic.getConnection();
//
//			String[] config = connection.split("~");
//			String elasticsearchip = config[0];
//			String elasticport = config[1];
//			String requesttype = config[2];
//			String username = config[3];
//			String password = config[4];
//			
//			
//			
//			RestClientBuilder builder1 = RestClient.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), "http"))
//					.setHttpClientConfigCallback(httpClientBuilder -> {
//						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
//						credentialsProvider.setCredentials(AuthScope.ANY,
//								new UsernamePasswordCredentials(username, password));
//						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
			
			
			String connection = ConnectionElastic.getConnection();

			String[] config = connection.split("~");
			String elasticsearchip = config[0];
			String elasticport = config[1];
			String requesttype = config[2];
//	    String fieldname2 = fieldofset.getFieldname();
			String username = "elastic"; // Replace with your Elasticsearch username
			String password = "elastic"; // Replace with your Elasticsearch password

	//	

			RestClientBuilder builder1 = RestClient
					.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
					.setHttpClientConfigCallback(httpClientBuilder -> {
						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
						credentialsProvider.setCredentials(AuthScope.ANY,
								new UsernamePasswordCredentials(username, password));
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					});
			
			RestHighLevelClient client = new RestHighLevelClient(builder1);
//					});
			String[] fieldsToFetch = { "@timestamp", "host.name", "agent.type", "_id", "message" };

//			RestHighLevelClient client = new RestHighLevelClient(builder1);
//			RestHighLevelClient client = ElasticConnection.getConnection();
			SearchRequest searchRequest = new SearchRequest("winlogbeat-logdata2");
			// String queryString = "event.code:3";
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			searchSourceBuilder.query(QueryBuilders.queryStringQuery(query));
			searchSourceBuilder.fetchSource(fieldsToFetch, null);

			// Set the SearchSourceBuilder to the SearchRequest
			searchRequest.source(searchSourceBuilder);

			// Execute the search request
			SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
			String sourceAsString = null;
			System.out.println("before hits");

//			insertQuery(query);
			if (searchResponse.getHits().getTotalHits().value > 0) {

				SearchHit[] hits3 = searchResponse.getHits().getHits();
				// System.out.println("hits in mysql " + hits);
				for (SearchHit hit : hits3) {
					// System.out.println("in for in mysql ");
					ob = new JSONObject();
					String id = hit.getId(); // Get document ID

					// System.out.println("source id in mysql" + id);
					Map<String, Object> sourceAsMap = hit.getSourceAsMap();
					// System.out.println("sourceAsMap for in mysql "+sourceAsMap);
					ob.put("timestamp", sourceAsMap.get("@timestamp").toString());
					ob.put("message", sourceAsMap.get("message").toString());
					// ob.put("message", sourceAsMap);
					ob.put("id", id);
					// System.out.println(" ob in mysql " + ob);

//                                                int objectrisk = (int) sourceAsMap.get("_id");
//                                                ob.put("risk", objectrisk);

					Map<Object, Object> object2 = (Map<Object, Object>) sourceAsMap.get("host");

					Map<Object, Object> agent = (Map<Object, Object>) sourceAsMap.get("agent");
//                                                Map<Object, Object> object3 = (Map<Object, Object>) sourceAsMap.get("type");
					// System.out.println(" object2 in mysql " + object2); //null
					String hostname = object2.get("name").toString();
					// System.out.println("hostname :: " + hostname);
					ob.put("hostname", hostname);
					ob.put("type", agent.get("type").toString());
					ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

//                                                ob.put("hostname", hostname);

					arr.put(ob);

				}

//					System.out.println("json array:::" + arr);

//                        for (SearchHit hit : hits) {
//
//                                alleventdata.add(hit.getSourceAsString());
//
//                        }
//                        LogofSource = alleventdata.toString();
//                        arr2 = new JSONArray(LogofSource);
				// System.out.println("viewAllEventListing4 data:"+arr2);

			}

//			
			System.out.println("flrouofdlfhorrofnjk ::::: " + arr);
			client.close();
		} catch (Exception e) {
			e.printStackTrace();
		}

		return arr;
	}

	@Override
	public JSONArray viewAllEventListing4(String kqlQuery) {

		JSONArray arr2 = null;
		// System.out.println("inside viewAllEventListing4 methd::::::::::");
		JSONObject ob = null;
		JSONArray arr = null;
//    String topLogSoruce = null;
		String LogofSource = null;
		List<String> alleventdata = null;
		try {
//			String connection = ConnectionElastic.getConnection();
//
//			String[] config = connection.split("~");
//			String elasticsearchip = config[0];
//			String elasticport = config[1];
//			String requesttype = config[2];
//
//			String username = "elastic"; // Replace with your Elasticsearch username
//			String password = "elastic"; // Replace with your Elasticsearch password
//
//			RestClientBuilder builder1 = RestClient.builder(new HttpHost("192.168.0.48", 9200, "http"))
//					.setHttpClientConfigCallback(httpClientBuilder -> {
//						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
//						credentialsProvider.setCredentials(AuthScope.ANY,
//								new UsernamePasswordCredentials(username, password));
//						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
//					});
			
//			String connection = ConnectionElastic.getConnection();
//
//			String[] config = connection.split("~");
//			String elasticsearchip = config[0];
//			String elasticport = config[1];
//			String requesttype = config[2];
//			String username = config[3];
//			String password = config[4];
			
			
			
//			RestClientBuilder builder1 = RestClient.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), "http"))
//					.setHttpClientConfigCallback(httpClientBuilder -> {
//						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
//						credentialsProvider.setCredentials(AuthScope.ANY,
//								new UsernamePasswordCredentials(username, password));
//						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
//					});

			String[] fieldsToFetch = { "@timestamp", "host.hostname", "agent.type", "_id", "message" };
			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
//			RestHighLevelClient client = new RestHighLevelClient(builder1);
//			RestHighLevelClient client = ElasticConnection.getConnection();
			
			String connection = ConnectionElastic.getConnection();

			String[] config = connection.split("~");
			String elasticsearchip = config[0];
			String elasticport = config[1];
			String requesttype = config[2];
//	    String fieldname2 = fieldofset.getFieldname();
			String username = "elastic"; // Replace with your Elasticsearch username
			String password = "elastic"; // Replace with your Elasticsearch password

	//	

			RestClientBuilder builder1 = RestClient
					.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
					.setHttpClientConfigCallback(httpClientBuilder -> {
						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
						credentialsProvider.setCredentials(AuthScope.ANY,
								new UsernamePasswordCredentials(username, password));
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					});
			
			RestHighLevelClient client = new RestHighLevelClient(builder1);
			SearchRequest searchRequest = new SearchRequest(ConnectionElastic.INDEX_NAME);

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			alleventdata = new ArrayList<>();
//            SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//            searchSourceBuilder.query(QueryBuilders.matchAllQuery());
//			searchSourceBuilder.query(rangeQuery);

			searchSourceBuilder.query(QueryBuilders.queryStringQuery(kqlQuery));
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//            searchSourceBuilder.trackTotalHits(true);
			searchSourceBuilder.from(0);
			searchSourceBuilder.size(50);
			searchSourceBuilder.fetchSource(fieldsToFetch, null);

			searchRequest.source(searchSourceBuilder);

			searchSourceBuilder.trackTotalHits(true);
			SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
			arr = new JSONArray();
			if (searchResponse.getHits().getTotalHits().value > 0) {

				SearchHit[] hits = searchResponse.getHits().getHits();

				for (SearchHit hit : hits) {

					ob = new JSONObject();
					String id = hit.getId(); // Get document ID

					// System.out.println("source id"+id);
					Map<String, Object> sourceAsMap = hit.getSourceAsMap();
					ob.put("timestamp", sourceAsMap.get("@timestamp").toString());
					if (sourceAsMap.get("message") == null) {
						ob.put("message", "N/A");
					} else {
						ob.put("message", sourceAsMap.get("message").toString());
					}
					// ob.put("message", sourceAsMap);
					ob.put("id", id);

//                                int objectrisk = (int) sourceAsMap.get("_id");
//                                ob.put("risk", objectrisk);

					Map<Object, Object> object2 = (Map<Object, Object>) sourceAsMap.get("host");
					Map<Object, Object> object3 = (Map<Object, Object>) sourceAsMap.get("agent");

					String hostname = (String) object2.get("hostname");
					ob.put("hostname", hostname);
					ob.put("type", object3.get("type").toString());

					ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");
//                                ob.put("hostname", hostname);

					arr.put(ob);

				}

				SearchRequest searchRequest1 = new SearchRequest("filebeat-datalog12");
				String[] fieldsToFetch1 = { "@timestamp", "host.hostname", "agent.type", "_id", "message" };
				SearchSourceBuilder searchSourceBuilder1 = new SearchSourceBuilder();
				alleventdata = new ArrayList<>();
//                    SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//                    searchSourceBuilder.query(QueryBuilders.matchAllQuery());
//				searchSourceBuilder1.query(rangeQuery);
				searchSourceBuilder.query(QueryBuilders.queryStringQuery(kqlQuery));
				searchSourceBuilder1.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//                    searchSourceBuilder.trackTotalHits(true);
				searchSourceBuilder1.from(0);
				searchSourceBuilder1.size(50);
				searchSourceBuilder1.fetchSource(fieldsToFetch1, null);

				searchRequest1.source(searchSourceBuilder1);

				searchSourceBuilder1.trackTotalHits(true);
				SearchResponse searchResponse1 = client.search(searchRequest1, RequestOptions.DEFAULT);
				// arr=new JSONArray();
				if (searchResponse1.getHits().getTotalHits().value > 0) {

					SearchHit[] hits1 = searchResponse1.getHits().getHits();

					for (SearchHit hit : hits1) {

						ob = new JSONObject();
						String id = hit.getId(); // Get document ID

						// System.out.println("source id fotyigate"+hit);
						Map<String, Object> sourceAsMap = hit.getSourceAsMap();
						ob.put("timestamp", sourceAsMap.get("@timestamp").toString());
						ob.put("message", sourceAsMap.get("message").toString());
						// ob.put("message", sourceAsMap);
						ob.put("id", id);

//                                        int objectrisk = (int) sourceAsMap.get("_id");
//                                        ob.put("risk", objectrisk);

						Map<Object, Object> object2 = (Map<Object, Object>) sourceAsMap.get("host");
						Map<Object, Object> object3 = (Map<Object, Object>) sourceAsMap.get("agent");

						String hostname = object2.get("hostname").toString();
						ob.put("hostname", hostname);
						ob.put("type", object3.get("type").toString());
//                                        ob.put("type", "fortigate");
						ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

//                                        ob.put("hostname", hostname);

						arr.put(ob);

					}
				}

				SearchRequest searchRequest3 = new SearchRequest("filebeat-mysqllogdata1");
				String[] fieldsToFetch3 = { "@timestamp", "host.name", "type", "_id", "message" };

				// Build the range query

				SearchSourceBuilder searchSourceBuilder3 = new SearchSourceBuilder();

				// searchSourceBuilder3.query(rangeQuery); // Add the range query to the search
				// source
				searchSourceBuilder.query(QueryBuilders.queryStringQuery(kqlQuery));
				searchSourceBuilder3.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));// @timestamp
																										// field in
//                            searchSourceBuilder.trackTotalHits(true);
				searchSourceBuilder3.from(0);
				searchSourceBuilder3.size(50);
				searchSourceBuilder3.fetchSource(fieldsToFetch3, null);

				searchRequest3.source(searchSourceBuilder3);

				searchSourceBuilder3.trackTotalHits(true);
				// System.out.println("searchSourceBuilder in mysql " + searchSourceBuilder);
				SearchResponse searchResponse3 = client.search(searchRequest3, RequestOptions.DEFAULT);
//				System.out.println("searchResponse in mysql " + searchResponse3);
				//
				if (searchResponse3.getHits().getTotalHits().value > 0) {

					SearchHit[] hits3 = searchResponse3.getHits().getHits();
					// System.out.println("hits in mysql " + hits);
					for (SearchHit hit : hits3) {
						// System.out.println("in for in mysql ");
						ob = new JSONObject();
						String id = hit.getId(); // Get document ID

						// System.out.println("source id in mysql" + id);
						Map<String, Object> sourceAsMap = hit.getSourceAsMap();
						// System.out.println("sourceAsMap for in mysql "+sourceAsMap);
						ob.put("timestamp", sourceAsMap.get("@timestamp").toString());
						ob.put("message", sourceAsMap.get("message").toString());
						// ob.put("message", sourceAsMap);
						ob.put("id", id);
						// System.out.println(" ob in mysql " + ob);

//                                                int objectrisk = (int) sourceAsMap.get("_id");
//                                                ob.put("risk", objectrisk);

						Map<Object, Object> object2 = (Map<Object, Object>) sourceAsMap.get("host");
//                                                Map<Object, Object> object3 = (Map<Object, Object>) sourceAsMap.get("type");
						// System.out.println(" object2 in mysql " + object2); //null
						String hostname = object2.get("name").toString();
						// System.out.println("hostname :: " + hostname);
						ob.put("hostname", hostname);
						ob.put("type", sourceAsMap.get("type").toString());
						ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

//                                                ob.put("hostname", hostname);

						arr.put(ob);

					}

//					System.out.println("json array:::" + arr);

//                        for (SearchHit hit : hits) {
//
//                                alleventdata.add(hit.getSourceAsString());
//
//                        }
//                        LogofSource = alleventdata.toString();
//                        arr2 = new JSONArray(LogofSource);
					// System.out.println("viewAllEventListing4 data:"+arr2);

				}
			}
			String[] fieldsToFetch4 = { "@timestamp", "host.name", "type", "_id", "message" };

			SearchRequest searchRequest4 = new SearchRequest("filebeat-mssqlogdata1");

			SearchSourceBuilder searchSourceBuilder4 = new SearchSourceBuilder();
			// alleventdata = new ArrayList<>();
//			 searchSourceBuilder4.query(rangeQuery); // Add the range query to the search
			searchSourceBuilder.query(QueryBuilders.queryStringQuery(kqlQuery));
			// source
			searchSourceBuilder4.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));// @timestamp field in
//        searchSourceBuilder.trackTotalHits(true);
			searchSourceBuilder4.from(0);
			searchSourceBuilder4.size(50);
			searchSourceBuilder4.fetchSource(fieldsToFetch4, null);

			searchRequest4.source(searchSourceBuilder4);

			searchSourceBuilder4.trackTotalHits(true);
			// System.out.println("searchSourceBuilder in mysql " + searchSourceBuilder);
			SearchResponse searchResponse4 = client.search(searchRequest4, RequestOptions.DEFAULT);
			// System.out.println("searchResponse in mysql " + searchResponse);
			// System.out.println("searchResponse.getHits().getTotalHits().value " +
			// searchResponse.getHits().getTotalHits().value);
			// arr = new JSONArray();
			if (searchResponse4.getHits().getTotalHits().value > 0) {

				SearchHit[] hits4 = searchResponse4.getHits().getHits();
				// System.out.println("hits in mysql " + hits);
				for (SearchHit hit : hits4) {
					// System.out.println("in for in mysql ");
					ob = new JSONObject();
					String id = hit.getId(); // Get document ID

					// System.out.println("source id in mysql" + id);
					Map<String, Object> sourceAsMap = hit.getSourceAsMap();
					// System.out.println("sourceAsMap for in mysql "+sourceAsMap);
					ob.put("timestamp", sourceAsMap.get("@timestamp").toString());
					ob.put("message", sourceAsMap.get("message").toString());
					// ob.put("message", sourceAsMap);
					ob.put("id", id);
					// System.out.println(" ob in mysql " + ob);

//                        int objectrisk = (int) sourceAsMap.get("_id");
//                        ob.put("risk", objectrisk);

					Map<Object, Object> object2 = (Map<Object, Object>) sourceAsMap.get("host");
//                        Map<Object, Object> object3 = (Map<Object, Object>) sourceAsMap.get("type");
					// System.out.println(" object2 in mysql " + object2); //null
					String hostname = object2.get("name").toString();
					// System.out.println("hostname :: " + hostname);
					ob.put("hostname", hostname);
					ob.put("type", sourceAsMap.get("type").toString());
					ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

//                        ob.put("hostname", hostname);

					arr.put(ob);

				}

			}
			String[] fieldsToFetch5 = { "@timestamp", "host.name", "type", "_id", "message" };

			// RestHighLevelClient client = new RestHighLevelClient(builder1);
			// Build the range query

			SearchRequest searchRequest5 = new SearchRequest("filebeat-apachelogdata1");

			SearchSourceBuilder searchSourceBuilder5 = new SearchSourceBuilder();
			// alleventdata = new ArrayList<>();
//			 searchSourceBuilder5.query(rangeQuery); // Add the range query to the search
			searchSourceBuilder.query(QueryBuilders.queryStringQuery(kqlQuery));
			// source
			searchSourceBuilder5.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));// @timestamp field in
//        searchSourceBuilder.trackTotalHits(true);
			searchSourceBuilder5.from(0);
			searchSourceBuilder5.size(50);
			searchSourceBuilder5.fetchSource(fieldsToFetch5, null);

			searchRequest5.source(searchSourceBuilder5);

			searchSourceBuilder5.trackTotalHits(true);
			// System.out.println("searchSourceBuilder in mysql " + searchSourceBuilder);
			SearchResponse searchResponse5 = client.search(searchRequest5, RequestOptions.DEFAULT);
			// System.out.println("searchResponse in mysql " + searchResponse);
			// System.out.println("searchResponse.getHits().getTotalHits().value " +
			// searchResponse.getHits().getTotalHits().value);
			// arr = new JSONArray();
			if (searchResponse5.getHits().getTotalHits().value > 0) {

				SearchHit[] hits5 = searchResponse5.getHits().getHits();
				// System.out.println("hits in mysql " + hits);
				for (SearchHit hit : hits5) {
					// System.out.println("in for in mysql ");
					ob = new JSONObject();
					String id = hit.getId(); // Get document ID

					// System.out.println("source id in mysql" + id);
					Map<String, Object> sourceAsMap = hit.getSourceAsMap();
					// System.out.println("sourceAsMap for in mysql "+sourceAsMap);
					ob.put("timestamp", sourceAsMap.get("@timestamp").toString());
					ob.put("message", sourceAsMap.get("message").toString());
					// ob.put("message", sourceAsMap);
					ob.put("id", id);
					// System.out.println(" ob in mysql " + ob);

//                        int objectrisk = (int) sourceAsMap.get("_id");
//                        ob.put("risk", objectrisk);

					Map<Object, Object> object2 = (Map<Object, Object>) sourceAsMap.get("host");
//                        Map<Object, Object> object3 = (Map<Object, Object>) sourceAsMap.get("type");
					// System.out.println(" object2 in mysql " + object2); //null
					String hostname = (String) object2.get("name");
					// System.out.println("hostname :: " + hostname);
					ob.put("hostname", hostname);
					ob.put("type", sourceAsMap.get("type").toString());
					ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

//                        ob.put("hostname", hostname);

					arr.put(ob);

				}

				// System.out.println("mysqllogdata1:::" + arr);

			}

			client.close();
		} catch (Exception e) {
			e.printStackTrace();
		}

		return arr;

	}

	@Override
	public JSONArray getFilteredRecords(QueryFilters filter, ArrayList<Conditions> fieldFilters, Field_SET fieldofset)
			{
		// System.out.println("inside getFilteredRecordse methd::::::::::");
		JSONObject ob = null;
		JSONArray topSrcIP = new JSONArray();
		String LogofSource = null;
		List<String> alleventdata = null;

		JSONArray arr = null;
		JSONArray inarray = null;
		try {
//			String connection = ConnectionElastic.getConnection();
//
//			String[] config = connection.split("~");
//			String elasticsearchip = config[0];
//			String elasticport = config[1];
//			String requesttype = config[2];
			String fieldname2 = fieldofset.getFieldname();
//			String username = "elastic"; // Replace with your Elasticsearch username
//			String password = "elastic"; // Replace with your Elasticsearch password
//
//			RestClientBuilder builder = RestClient.builder(new HttpHost("192.168.0.48", 9200, "http"))
//					.setHttpClientConfigCallback(httpClientBuilder -> {
//						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
//						credentialsProvider.setCredentials(AuthScope.ANY,
//								new UsernamePasswordCredentials(username, password));
//						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
//					});
			
//			String connection = ConnectionElastic.getConnection();
//
//			String[] config = connection.split("~");
//			String elasticsearchip = config[0];
//			String elasticport = config[1];
//			String requesttype = config[2];
//			String username = config[3];
//			String password = config[4];
			
			
			
//			RestClientBuilder builder = RestClient.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), "http"))
//					.setHttpClientConfigCallback(httpClientBuilder -> {
//						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
//						credentialsProvider.setCredentials(AuthScope.ANY,
//								new UsernamePasswordCredentials(username, password));
//						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
//					});
//
//			RestHighLevelClient client = new RestHighLevelClient(builder);
//			RestHighLevelClient client = ElasticConnection.getConnection();
			
			String connection = ConnectionElastic.getConnection();

			String[] config = connection.split("~");
			String elasticsearchip = config[0];
			String elasticport = config[1];
			String requesttype = config[2];
//	    String fieldname2 = fieldofset.getFieldname();
			String username = "elastic"; // Replace with your Elasticsearch username
			String password = "elastic"; // Replace with your Elasticsearch password

	//	

			RestClientBuilder builder1 = RestClient
					.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
					.setHttpClientConfigCallback(httpClientBuilder -> {
						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
						credentialsProvider.setCredentials(AuthScope.ANY,
								new UsernamePasswordCredentials(username, password));
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					});
			
			RestHighLevelClient client = new RestHighLevelClient(builder1);
			// Build the range query
			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

			// Build the match all query
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery());
			
			
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery());

			SearchRequest searchRequest = new SearchRequest("kqlquerykqlmaster");
			JSONArray finalarray = null;

			JSONObject docs = null;
			List<String> sourceipaddresslist = null;
			String date = filter.getDate();
			String time = filter.getTime();
			List<Conditions> fieldFilter = filter.getFieldFilters();
			String fieldtype = null;
			String operator = null;
			String fieldvalue = null;
			if (filter.getFieldFilters() != null && filter.getFieldFilters().size() > 0) {

				for (Conditions condition : fieldFilter) {
					fieldtype = condition.getFiltertype();
					operator = condition.getOperator();
					fieldvalue = condition.getValue();

					SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
					searchSourceBuilder.query(boolQuery);

					sourceipaddresslist = new ArrayList<>();

					if (fieldtype != null) {
						if (fieldtype == "@timestamp") {

							searchSourceBuilder
									.query(QueryBuilders.rangeQuery("@timestamp").gte("now-" + time + "h").lte("now"));

						} else if (fieldtype == "date") {

							searchSourceBuilder
									.query(QueryBuilders.rangeQuery("@timestamp").gte("now-" + date + "d").lte("now"));

						} else if (fieldtype == "groupBy") {

							TermsAggregationBuilder termsBuilder = AggregationBuilders.terms("group_by_field")
									.field(fieldname2);
							ValueCountAggregationBuilder countBuilder = AggregationBuilders.count("group_count")
									.field(fieldname2);

							termsBuilder.subAggregation(countBuilder);

							searchSourceBuilder.aggregation(termsBuilder);
						}

						searchSourceBuilder.from(0);
						searchSourceBuilder.size(40);
						SearchRequest searchrequest = new SearchRequest(ConnectionElastic.INDEX_NAME);

						searchrequest.source(searchSourceBuilder);
						searchSourceBuilder.trackTotalHits(true);

						searchRequest.source(searchSourceBuilder);

						SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
						// Process searchResponse as needed
						// System.out.println(searchResponse.toString());

						Map<String, Object> documentFields = null;
						String ip = null;
						String mac = null;
						finalarray = new JSONArray();
						Aggregations aggregations = searchResponse.getAggregations();
						arr = new JSONArray();
						JSONObject object = null;
						// System.out.println(" searchresponse ::"+searchResponse.toString());

						if (searchResponse.getHits().getTotalHits().value > 0) {
							SearchHit[] searchHit = searchResponse.getHits().getHits();

							long countfield = 0;
							Terms groupByField = null;

							if (fieldtype == "groupBy") {
								groupByField = searchResponse.getAggregations().get("group_by_field");
							}

							if (groupByField.getBuckets().size() == 0) {
								docs = new JSONObject();
								arr = new JSONArray();
								docs.put("response", "404");
								docs.put("error", "field not found");
								docs.put("totalHits", "0");

								arr.put(docs);
							}
							if (groupByField != null) {
								for (Terms.Bucket bucket : groupByField.getBuckets()) {
									if (!(bucket.getKey().toString().contains("-"))) {
										object = new JSONObject();
//								object.put("log_" + bucket.getKey().toString(), bucket.getDocCount());
										object.put("kqlquery", bucket.getKey().toString());

//										object.put("y", bucket.getDocCount());
//										object.put("onclick","<a href='#' style='color:white;'   data-target='#modal-editdevice' data-toggle='modal' onclick='viewrulename(\""
//												+ bucket.getKey().toString() + "\")'>" + bucket.getKey().toString()
//												+ "</a>" );
//										arr.put(object);
										// finalarray.put(object);
										// System.out.println("json array :::" + finalarray);
									}
								}
							}

						}

					}
				}

			} else {
				docs = new JSONObject();
				arr = new JSONArray();
				docs.put("response", "404");
				docs.put("error", "no condition provided");
				docs.put("totalHits", "0");
				arr.put(docs);

			}
			// System.out.println(" of sourceip :::");
			// System.out.println("arr of threat pie ::: " + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}

		// System.out.println("arr of threat pie ::: " + arr);
		return arr;

	}

	@Override
	public JSONArray viewAllEventListing4(String value, String ip, HttpSession session) {
		// TODO Auto-generated method stub

		int percentage = 0;
		double total_per = 0.0;
		double per = 0;
//		//System.out.println("values of evnets getAllEventListing:" + value);
		HashMap<Integer, String> values = DeviceType.values;
		JSONArray jarray = null;
		jarray = new JSONArray();
		HashMap<String, String> hm = DeviceType.hm;
		String param1 = "";
		String param = "";
		if (!ip.equalsIgnoreCase("all")) {
//			//System.out.println("in all");
			param1 = " AND ip_address='" + ip + "'";
			// //System.out.println("Param1::::::::: '''''" + param1);
			// //System.out.println("inside all ::::::::");
		}
		if (value.contains("#")) {
//			//System.out.println("in #");
			String val[] = value.split("#");
			// //System.out.println("Value:val[0]:" + val[0]);
			// //System.out.println("Value:val[1]:" + val[1]);
			String type = val[0];
			String subType = val[1];
//			if (subType.contains(",")) {
//				subType = "all";
//			}
			// //System.out.println("Subtype value:" + subType);
			String[] stringarray11 = subType.split("[,]+");
			for (int i1 = 0; i1 < stringarray11.length; i1++) {
				// //System.out.println("stringarray11" + stringarray11[i1]);
				Criteria crit = getSession().createCriteria(device_all_syslogs.class);
				crit = crit.setProjection(Projections.projectionList().add(Projections.property("r_time"))

						.add(Projections.property("l_param")).add(Projections.property("l_level"))
						.add(Projections.property("l_level")).add(Projections.property("l_date"))
						.add(Projections.property("l_rawmsg")));

				String value1 = values.get(1);
				String[] stringarray1 = value1.split("[~]+");
				int m = Integer.parseInt(stringarray1[0]);
				int d = Integer.parseInt(stringarray1[1]);
				int h = Integer.parseInt(stringarray1[2]);
				SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
				Calendar c = Calendar.getInstance();
				// Date date1 = c.getTime();
				Date dateold = c.getTime();
				c.add(Calendar.SECOND, 10);
				Date date = c.getTime();
				c.setTime(dateold);
				c.add(Calendar.MONTH, -m);
				c.add(Calendar.DATE, -d);
				c.add(Calendar.HOUR, -h);

				// Convert calendar back to Date
				Date currentDatePlusOne = c.getTime();

				crit.add(Restrictions.gt("r_time", currentDatePlusOne));
				crit.add(Restrictions.lt("r_time", date));

				crit.add(Restrictions.eq("l_threat", type));
				crit.add(Restrictions.eq("l_param", stringarray11[i1]));
				List<Object[]> lis = crit.list();
//				//System.out.println("query::: size" + lis.size());
				int conutcheck = 0;
				for (Object[] objects : lis) {

					conutcheck++;
					JSONArray array1 = new JSONArray();
					JSONObject jsonrowfilter = new JSONObject();
					jsonrowfilter.put("date", objects[0]);
					jsonrowfilter.put("insertionTime", objects[0]);
					jsonrowfilter.put("ruleDetectionTime", objects[0]);
					jsonrowfilter.put("severityLevel", objects[15]);
					jsonrowfilter.put("threatLevel", objects[11].toString());
					if (objects[6].toString().contains("tcp")) {
						jsonrowfilter.put("protocolType", "TCP");
					} else {
						jsonrowfilter.put("protocolType", "UDP");
					}
					jsonrowfilter.put("ip", objects[1]);
					String ip1 = objects[1].toString();
					String d_type = hm.get(ip1);
					if (d_type == null) {
						jsonrowfilter.put("device", "NA");
						jsonrowfilter.put("branch", "NA");
					} else {
						String[] stringarray = d_type.split("[~]+");
						jsonrowfilter.put("device", stringarray[0]);
						jsonrowfilter.put("branch", stringarray[1]);
					}

					if (objects[2].toString().equalsIgnoreCase("NA")) {

						jsonrowfilter.put("sourceip", objects[2]);
						// System.out.println("sourceip == " + objects[2]);
					} else {
						jsonrowfilter.put("sourceip",
								"<a href='#' style='color:#60a3e8'   data-target='#modal-editdevice' data-toggle='modal' onclick='viewsourceip(\""
										+ objects[2].toString() + "\")'>" + objects[2].toString() + "</a>");
					}
					if (objects[3].toString().contains(",")) {
						jsonrowfilter.put("sourceport", "Multiple Ports");
					} else {
						jsonrowfilter.put("sourceport", objects[3]);
					}

					if (objects[4].toString().equalsIgnoreCase("NA")) {
						jsonrowfilter.put("destionip", objects[1]);
					} else {
						jsonrowfilter.put("destionip", objects[4]);
					}

					if (objects[5].toString().contains(",")) {
						jsonrowfilter.put("destionport", "Multiple Ports");
					} else {
						jsonrowfilter.put("destionport", objects[5]);
					}
					jsonrowfilter.put("rule", objects[10]);
					jsonrowfilter.put("param", objects[6]);
					if (objects[7] == null || objects[7].equals(" ")) {
						jsonrowfilter.put("value", "NA");
					} else {
						String pattern = ".*T[^u]\\d+\\..*";
						String pattern1 = ".*T[^u]\\d+";
						if (objects[7].toString().matches(pattern) || objects[7].toString().matches(pattern1)) {
							jsonrowfilter.put("value",
									"<a href='#'  style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
											+ objects[7].toString() + "\")'>" + objects[7].toString() + "</a>");
						} else {
							jsonrowfilter.put("value", objects[7].toString());
						}
					}
					jsonrowfilter.put("count", objects[8]);
					jsonrowfilter.put("msg", objects[9]);
					jsonrowfilter.put("action",
							"<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
									+ objects[1] + "\",\"" + objects[2] + "\", \"" + objects[10] + "\",\"" + objects[12]
									+ "\",\"" + objects[3] + "\",\"" + objects[4] + "\",\"" + objects[5] + "\",\""
									+ objects[6] + "\",\"" + objects[13] + "\")'>" + '+' + "</a>");
					String isLevel = "";
					if (objects[11] == null) {
						isLevel = "false";
					} else {
						String level1 = objects[11].toString();
						total_per = Double.parseDouble(level1) / 7;
						percentage = (int) (total_per * 100);
					}
					jsonrowfilter.put("level", percentage);
					if (!objects[14].toString().equalsIgnoreCase("NA")) {
						// //System.out.println("Insdie values:="+objects[14].toString());
						Criteria crit1 = getSession().createCriteria(siem_tip.class);
						ProjectionList proListt1 = Projections.projectionList();
						proListt1.add(Projections.property("data"));
						proListt1.add(Projections.property("IP"));
						crit1.setProjection(proListt1);
						crit1.add(Restrictions.eq("sr_no", Integer.parseInt(objects[14].toString())));
						List<Object[]> lis11 = crit1.list();
						for (Object[] objects11 : lis11) {
							// System.out.println("objects11[0] of tipip=" + objects11[0]);
							jsonrowfilter.put("ioc", "Compromised " + objects11[0] + " found in the event.");
						}
					} else {
						jsonrowfilter.put("ioc", "NA");
					}

					Criteria crit1 = getSession().createCriteria(ReputationIpDetails.class);
					ProjectionList proListt1 = Projections.projectionList();
					proListt1.add(Projections.property("blacklistChecks"));
					proListt1.add(Projections.property("vpnDetectionCheck"));
					proListt1.add(Projections.property("reputationScore"));
					proListt1.add(Projections.property("actionTaken"));
					crit1.setProjection(proListt1);
					crit1.add(Restrictions.eq("ipaddress", ip1));
					List<Object[]> lis11 = crit1.list();
					if (lis11.size() != 0) {
						for (Object[] objects11 : lis11) {
							String value123 = objects11[2].toString();
							String score = value123.substring(0, value123.lastIndexOf("%"));
							// System.out.println("score == " + score);
							jsonrowfilter.put("rulematch", "Yes");
							if (Integer.valueOf(objects[11].toString()) > 5 && Integer.valueOf(score) > 50) {
								List<Object[]> list111 = getSession().createSQLQuery(
										"SELECT action_id,action_name from siem_action_for_events WHERE ip_address='"
												+ ip1 + "' AND source_ip='" + objects[2] + "' AND param='" + objects[6]
												+ "'")
										.list();
								if (list111.size() != 0) {
									for (Object[] objects111 : list111) {
										jsonrowfilter.put("actionTaken",
												"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='actionTakenDetails(\""
														+ objects111[0] + "\")'>" + objects11[3].toString() + " "
														+ objects111[0] + "</a>");
									}
								} else {
									jsonrowfilter.put("actionTaken", "No");
								}
							} else {
								jsonrowfilter.put("actionTaken", "No");
							}
							if (objects[2].toString().equalsIgnoreCase("NA")) {
								jsonrowfilter.put("scoreReputation", "0");
							} else {
								jsonrowfilter.put("scoreReputation", score);
							}
						}
					} else {
						jsonrowfilter.put("rulematch", "NA");
						jsonrowfilter.put("actionTaken", "NA");
						jsonrowfilter.put("scoreReputation", "NA");
					}
					jsonrowfilter.put("Raw_message", objects[16]);
					jarray.put(jsonrowfilter);

				}

//				//System.out.println("counttteerr # :::::>>  " + conutcheck + "jsonlenth :::::>>  " + jarray.length());

			}

		} else if (value.contains("Hr")) {
			String val[] = value.split(" ");
			String hour = val[0];
			String hoursplit[] = hour.split("-");
			String fromHour = hoursplit[0];
			String toHour = hoursplit[1];
			String toHour1 = toHour.replace("Hr", "");
			//// System.out.println("From Hour: " + fromHour + "To Hour: " + toHour1);
			//// System.out.println("in hr");
			try {
				// //System.out.println("Before Projection List ");
				Session s = getSession();
				// ip_address,l_param,l_msg,l_source_ip,l_destination_ip,l_source_port,l_destination_port,l_count
				// //System.out.println("s =" + s);
				Criteria crit = getSession().createCriteria(device_all_syslogs.class);
				ProjectionList proList = Projections.projectionList();
				proList.add(Projections.property("r_time"));
				proList.add(Projections.property("ip_address"));
				proList.add(Projections.property("l_source_ip"));
				proList.add(Projections.property("l_source_port"));
				proList.add(Projections.property("l_destination_ip"));
				proList.add(Projections.property("l_destination_port"));
				proList.add(Projections.property("l_param"));
				proList.add(Projections.property("l_value"));
				proList.add(Projections.property("l_level"));
				proList.add(Projections.property("l_msg"));
				proList.add(Projections.property("l_threat"));
				proList.add(Projections.property("l_level"));
				proList.add(Projections.property("l_protocol"));
				proList.add(Projections.property("sr_no"));
				proList.add(Projections.property("l_date"));
				proList.add(Projections.property("l_severity"));
				proList.add(Projections.property("l_rawmsg"));

				crit.setProjection(proList);
				// //System.out.println("param1"+param1);
				// String s1="DATE(r_time) = DATE(CURDATE())";
				// //System.out.println("s1"+s1);
				// //System.out.println("DB Type:::" +
				// environment.getRequiredProperty("jdbc.url"));
				String DBType = environment.getRequiredProperty("jdbc.url");
				if (DBType.contains("mysql")) {
					crit.add(Restrictions.sqlRestriction("DATE(r_time) = DATE(CURDATE())"));

					crit.add(Restrictions.sqlRestriction("HOUR(r_time) = '" + fromHour + "'"));
				} else {
					crit.add(Restrictions.sqlRestriction("Convert(date,r_time,103) = Convert(date, GETDATE(),103)"));
					crit.add(Restrictions.sqlRestriction("DATEPART(HOUR,r_time) = '" + fromHour + "'"));
				}
				// " + param1 + "
				// crit.add(Restrictions.sqlRestriction(param1));
				List<Object[]> lis = crit.list();
				int conutcheck = 0;

				// int sr_no=0;
				for (Object[] objects : lis) {
					conutcheck++;

					JSONArray jarray1 = null;
					jarray1 = new JSONArray();
					JSONObject jsonrowhr = new JSONObject();
					jsonrowhr.put("date", objects[0]);
					jsonrowhr.put("insertionTime", objects[0]);
					jsonrowhr.put("ruleDetectionTime", objects[0]);
					jsonrowhr.put("severityLevel", objects[15]);
					jsonrowhr.put("threatLevel", objects[11].toString());
					if (objects[6].toString().contains("tcp")) {
						jsonrowhr.put("protocolType", "TCP");
					} else {
						jsonrowhr.put("protocolType", "UDP");
					}

					jsonrowhr.put("ip", objects[1]);
					// jarray1.put(objects[0]);
					// jarray1.put(objects[1]);
					String ip1 = objects[1].toString();
					String d_type = hm.get(ip1);
					if (d_type == null) {
						jsonrowhr.put("device", "NA");
						jsonrowhr.put("branch", "NA");
					} else {
						String[] stringarray = d_type.split("[~]+");
						jsonrowhr.put("device", stringarray[0]);
						jsonrowhr.put("branch", stringarray[1]);
					}

					// jsonrowhr.put("sourceip", objects[2]);
					if (objects[2].toString().equalsIgnoreCase("NA")) {

						jsonrowhr.put("sourceip", objects[2].toString());
//						//System.out.println("sourceip == " + objects[2]);
					} else {
						jsonrowhr.put("sourceip",
								"<a href='#'   style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewsourceip(\""
										+ objects[2].toString() + "\")'>" + objects[2].toString() + "</a>");
					}
					// array1.put(stringarray[0]);
					// array1.put(stringarray[1]);
					// array1.put(d_type);

					// array1.put(objects[2].toString());
					if (objects[3].toString().contains(",")) {
						jsonrowhr.put("sourceport", "Multiple Ports");
					} else {
						jsonrowhr.put("sourceport", objects[3]);
					}

					// jsonrowhr.put("destionip", objects[4]);
					if (objects[4].toString().equalsIgnoreCase("NA")) {
						jsonrowhr.put("destionip", objects[1]);
					} else {
						jsonrowhr.put("destionip", objects[4]);
					}

					if (objects[5].toString().contains(",")) {
						jsonrowhr.put("destionport", "Multiple Ports");
					} else {
						jsonrowhr.put("destionport", objects[5]);
					}
					jsonrowhr.put("rule", objects[10]);
					jsonrowhr.put("param", objects[6]);

					if (objects[7] == null || objects[7].equals(" ")) {
						// System.out.println("l_value of null=:");

						jsonrowhr.put("value", "NA");
					} else {
						String pattern = ".*T[^u]\\d+\\..*";
						// String line = "Order QT300. Now!";
						String pattern1 = ".*T[^u]\\d+";
						// //System.out.println("objects1[7].toString().matches(pattern1):"+objects1[7].toString().matches(pattern1));
						if (objects[7].toString().matches(pattern) || objects[7].toString().matches(pattern1)) {
							jsonrowhr.put("value",
									"<a href='#'  style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
											+ objects[7].toString() + "\")'>" + objects[7].toString() + "</a>");
						} else {
							// //System.out.println("NO MATCH");
							jsonrowhr.put("value", objects[7].toString());
						}
//					if (objects[7].toString().startsWith("T")) {
//						jsonrowhr.put("value",
//								"<a href='#'    style='color:#60a3e8' data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
//										+ objects[7].toString() + "\")'>" + objects[7].toString() + "</a>");
//					} else {
//						jsonrowhr.put("value", objects[7].toString());
//					}
					}
					jsonrowhr.put("count", objects[8]);
					jsonrowhr.put("msg", objects[9]);
					jsonrowhr.put("action",
							"<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
									+ objects[1] + "\",\"" + objects[2] + "\", \"" + objects[10] + "\",\"" + objects[12]
									+ "\",\"" + objects[3] + "\",\"" + objects[4] + "\",\"" + objects[5] + "\",\""
									+ objects[6] + "\",\"" + objects[13] + "\")'>" + '+' + "</a>");
//					jsonrowhr.put("action",
//							"<a href='#'  data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
//									+ objects[1] + "\",\"" + objects[2] + "\", \"" + objects[10] + "\",\"" + objects[12]
//									+ "\",\"" + objects[3] + "\",\"" + objects[13] + "\")'>" + '+' + "</a>");
					String isLevel = "";
					if (objects[11] == null) {
						isLevel = "false";
					} else {
						String level1 = objects[11].toString();
						// //System.out.println("Integer.parseInt(level1):=" +
						// Double.parseDouble(level1));

						// if (Integer.parseInt(level1) >5) {
						// per= Double.parseDouble(level1)-2;
						// //System.out.println("per:" + per);
						total_per = Double.parseDouble(level1) / 7;
						// //System.out.println("inside level:=" + total_per);
						percentage = (int) (total_per * 100);

					}
					jsonrowhr.put("level", percentage);
					if (!objects[14].toString().equalsIgnoreCase("NA")) {
						// //System.out.println("Insdie values:="+objects[14].toString());
						Criteria crit1 = getSession().createCriteria(siem_tip.class);
						ProjectionList proListt1 = Projections.projectionList();
						proListt1.add(Projections.property("data"));
						proListt1.add(Projections.property("IP"));

						crit1.setProjection(proListt1);

						crit1.add(Restrictions.eq("sr_no", Integer.parseInt(objects[14].toString())));

						List<Object[]> lis11 = crit1.list();
						for (Object[] objects11 : lis11) {
							// if(objects11[0].equals(srip11)) {
							// jsonrow.put("domain_ip", objects11[0]);
							// //System.out.println("objects11[0] of tipip="+objects11[0]);
							jsonrowhr.put("ioc", "Compromised " + objects11[0] + " found in the event.");

						}

					} else {
						jsonrowhr.put("ioc", "NA");
					}

					Criteria crit1 = getSession().createCriteria(ReputationIpDetails.class);
					ProjectionList proListt1 = Projections.projectionList();
					proListt1.add(Projections.property("blacklistChecks"));
					proListt1.add(Projections.property("vpnDetectionCheck"));
					proListt1.add(Projections.property("reputationScore"));
					proListt1.add(Projections.property("actionTaken"));
					crit1.setProjection(proListt1);
					crit1.add(Restrictions.eq("ipaddress", ip1));
					List<Object[]> lis11 = crit1.list();
					if (lis11.size() != 0) {
						for (Object[] objects11 : lis11) {
							String value123 = objects11[2].toString();
							String score = value123.substring(0, value123.lastIndexOf("%"));
							// System.out.println("score == " + score);
							jsonrowhr.put("rulematch", "Yes");
							if (Integer.valueOf(objects[11].toString()) > 5 && Integer.valueOf(score) > 50) {
								List<Object[]> lis111 = getSession().createSQLQuery(
										"SELECT action_id,action_name from siem_action_for_events WHERE ip_address='"
												+ ip1 + "' AND source_ip='" + objects[2] + "' AND param='" + objects[6]
												+ "'")
										.list();
								if (lis111.size() != 0) {
									for (Object[] objects111 : lis111) {
										jsonrowhr.put("actionTaken",
												"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='actionTakenDetails(\""
														+ objects111[0] + "\")'>" + objects11[3].toString() + " "
														+ objects111[0] + "</a>");
									}
								} else {
									jsonrowhr.put("actionTaken", "No");
								}
							} else {
								jsonrowhr.put("actionTaken", "No");
							}
							if (objects[2].toString().equalsIgnoreCase("NA")) {
								jsonrowhr.put("scoreReputation", "0");
							} else {
								jsonrowhr.put("scoreReputation", score);
							}
						}
					} else {
						jsonrowhr.put("rulematch", "NA");
						jsonrowhr.put("actionTaken", "NA");
						jsonrowhr.put("scoreReputation", "NA");
					}
					jsonrowhr.put("Raw_message", objects[16]);

					jarray.put(jsonrowhr);
				}
				// //System.out.println("array" + jarray);
//				//System.out.println("counttteerr hr :::::>>  " + conutcheck + "jsonlenth :::::>>  " + jarray.length());

			} catch (Exception e) {
				// System.out.println("[EXCEPTION IN LOGIN THREATS TABLE DATA : ]" + e);
				e.printStackTrace();
			}
		}

		else {
			try {
				String branch = session.getAttribute("parameter").toString();
				branch = branch.replaceAll(",", "','");

				Query query = getSession()
						.createSQLQuery("select device_ip from add_device where location IN ('" + branch + "')");
				ArrayList ip5 = (ArrayList) query.list();
				System.out.println("ip list!!!!" + ip5);

				// int range22 = Integer.parseInt(range);
				// int range33 = Integer.parseInt(range1);
//				//System.out.println("Before Projection List else");
//				//System.out.println("in hr else");
				Session s = getSession();
				// ip_address,l_param,l_msg,l_source_ip,l_destination_ip,l_source_port,l_destination_port,l_count
				// //System.out.println("s =" + s);
				Criteria crit1 = getSession().createCriteria(device_all_syslogs.class);
				ProjectionList proList1 = Projections.projectionList();
				proList1.add(Projections.property("r_time"));
				proList1.add(Projections.property("ip_address"));
				proList1.add(Projections.property("l_source_ip"));
				proList1.add(Projections.property("l_source_port"));
				proList1.add(Projections.property("l_destination_ip"));
				proList1.add(Projections.property("l_destination_port"));
				proList1.add(Projections.property("l_param"));
				proList1.add(Projections.property("l_value"));
				proList1.add(Projections.property("l_level"));
				proList1.add(Projections.property("l_msg"));
				proList1.add(Projections.property("l_threat"));
				proList1.add(Projections.property("l_level"));
				proList1.add(Projections.property("l_protocol"));
				proList1.add(Projections.property("sr_no"));
				proList1.add(Projections.property("l_date"));
				proList1.add(Projections.property("l_severity"));
				proList1.add(Projections.property("l_rawmsg"));

				crit1.setProjection(proList1);
				//// System.out.println("param1" + param1);

				String value12 = values.get(1);
				//// System.out.println("The Device Type of else =:- " + value12);
				String[] stringarray11 = value12.split("[~]+");

				int m = Integer.parseInt(stringarray11[0]);
				int d = Integer.parseInt(stringarray11[1]);
				int h = Integer.parseInt(stringarray11[2]);
				//// System.out.println("stringarray[0]dsfsdfsfd" + m + d + h);
				SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
				Calendar c = Calendar.getInstance();
				// Date date1 = c.getTime();
				Date dateold = c.getTime();
				c.add(Calendar.SECOND, 10);
				Date date = c.getTime();
				c.setTime(dateold);
				// Perform addition/subtraction

				c.add(Calendar.MONTH, -m);
				c.add(Calendar.DATE, -d);
				c.add(Calendar.HOUR, -h);

				// Convert calendar back to Date

				System.out.println("date lt ::" + date);
				Date currentDatePlusOne = c.getTime();
				System.out.println("currentDatePlusOne  gt::" + currentDatePlusOne);
				crit1.add(Restrictions.in("ip_address", ip5));
				crit1.add(Restrictions.gt("r_time", currentDatePlusOne));
				crit1.add(Restrictions.lt("r_time", date));
				crit1.addOrder(Order.desc("r_time"));

				// crit1.setFirstResult(range22);
				// crit1.setMaxResults(range33);
				//// System.out.println("currentDatePlusOne ::.."+currentDatePlusOne);
				//// System.out.println("date ...::"+date);
				List<Object[]> lis1 = crit1.list();

				// int sr_no=0;
//				//System.out.println("lis1lis1..."+lis1.toString());
				int conutcheck = 0;
				for (Object[] objects1 : lis1) {
					conutcheck++;

					JSONArray jarray1 = null;
					jarray1 = new JSONArray();
					JSONObject jsonrow = new JSONObject();
					jsonrow.put("date", objects1[0]);
					jsonrow.put("insertionTime", objects1[0]);
					jsonrow.put("ruleDetectionTime", objects1[0]);
					jsonrow.put("severityLevel", objects1[15]);
					jsonrow.put("threatLevel", objects1[11].toString());
//					jsonrow.put("rawmessage", objects1[16].toString());
					if (objects1[6].toString().contains("tcp")) {
						jsonrow.put("protocolType", "TCP");
					} else {
						jsonrow.put("protocolType", "UDP");
					}
					jsonrow.put("ip", objects1[1]);
//				jarray1.put(objects1[0]);
//				jarray1.put(objects1[1]);
					String ip1 = objects1[1].toString();
					String d_type = hm.get(ip1);
					if (d_type == null) {
						jsonrow.put("device", "NA");
						jsonrow.put("branch", "NA");
					} else {
						String[] stringarray = d_type.split("[~]+");
						jsonrow.put("device", stringarray[0]);
						jsonrow.put("branch", stringarray[1]);
					}

					if (objects1[2] == null || objects1[2].toString().equalsIgnoreCase("NA")) {
						jsonrow.put("sourceip", "NA");
//						//System.out.println("sourceip == " + objects1[2]);
					} else {
						jsonrow.put("sourceip",
								"<a href='#'   style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewsourceip(\""
										+ objects1[2].toString() + "\")'>" + objects1[2].toString() + "</a>");
					}
					// //System.out.println("source ip:="+ objects1[2]);
					if (objects1[3].toString().contains(",")) {
						jsonrow.put("sourceport", "Multiple ports");
					} else {
						jsonrow.put("sourceport", objects1[3].toString());
					}
					// jsonrow.put("destionip", objects1[4]);
					if (objects1[4] == null || objects1[4].toString().equalsIgnoreCase("NA")) {
						jsonrow.put("destionip", objects1[1]);
					} else {
						jsonrow.put("destionip", objects1[4]);
					}
					if (objects1[5].toString().contains(",")) {
						jsonrow.put("destionport", "Multiple ports");
					} else {
						jsonrow.put("destionport", objects1[5].toString());
					}
					jsonrow.put("rule", objects1[10].toString());
					jsonrow.put("param", objects1[6]);
					// jsonrow.put("value", objects1[7]);
					if (objects1[7] == null || objects1[7].equals(" ")) {
						// //System.out.println("l_value of null=:");

						jsonrow.put("value", "NA");
					} else {

						String pattern = ".*T[^u]\\d+\\..*";
						String pattern1 = ".*T[^u]\\d+";
						// //System.out.println("objects1[7].toString().matches(pattern1):"+objects1[7].toString().matches(pattern1));
						if (objects1[7].toString().matches(pattern) || objects1[7].toString().matches(pattern1)) {
							jsonrow.put("value",
									"<a href='#'  style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
											+ objects1[7].toString() + "\")'>" + objects1[7].toString() + "</a>");
						} else {
							// //System.out.println("NO MATCH");
							jsonrow.put("value", objects1[7].toString());
						}
					}
//					jsonrow.put("count", objects1[8]);
					jsonrow.put("count", "1");
					jsonrow.put("msg", objects1[9]);
					jsonrow.put("action",
							"<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
									+ objects1[1] + "\",\"" + objects1[2] + "\", \"" + objects1[10] + "\",\""
									+ objects1[12] + "\",\"" + objects1[3] + "\",\"" + objects1[4] + "\",\""
									+ objects1[5] + "\",\"" + objects1[6] + "\",\"" + objects1[13] + "\")'>" + '+'
									+ "</a>");
					String isLevel = "";
					if (objects1[11] == null) {
						isLevel = "false";
					} else {
						String level1 = objects1[11].toString();
						// //System.out.println("Integer.parseInt(level1):=" +
						// Double.parseDouble(level1));

						// if (Integer.parseInt(level1) >5) {
						// per= Double.parseDouble(level1)-2;
						// //System.out.println("per:" + per);
						total_per = Double.parseDouble(level1) / 7;
						// //System.out.println("inside level:=" + total_per);
						percentage = (int) (total_per * 100);

					}
					jsonrow.put("level", percentage);
					objects1[14] = "NA";
					if (!objects1[14].toString().equalsIgnoreCase("NA")) {
						//// System.out.println("Insdie values:=" + objects1[14].toString());
						Criteria crit11 = getSession().createCriteria(siem_tip.class);
						ProjectionList proListt1 = Projections.projectionList();
						proListt1.add(Projections.property("data"));
						proListt1.add(Projections.property("IP"));

						crit11.setProjection(proListt1);

						crit11.add(Restrictions.eq("sr_no", Integer.parseInt(objects1[14].toString())));

						List<Object[]> lis11 = crit11.list();
						for (Object[] objects11 : lis11) {
							jsonrow.put("ioc", "Compromised " + objects11[0] + " found in the event.");

						}

					} else {
						jsonrow.put("ioc", "NA");
					}
					//// System.out.println("ip1 ::::" + ip1);
					Criteria crit11 = getSession().createCriteria(ReputationIpDetails.class);
					ProjectionList proListt1 = Projections.projectionList();
					proListt1.add(Projections.property("blacklistChecks"));
					proListt1.add(Projections.property("vpnDetectionCheck"));
					proListt1.add(Projections.property("reputationScore"));
					proListt1.add(Projections.property("actionTaken"));
					crit11.setProjection(proListt1);
					crit11.add(Restrictions.eq("ipaddress", ip1));
					List<Object[]> lis11 = crit11.list();
					if (lis11.size() != 0) {
						for (Object[] objects11 : lis11) {
							String value123 = objects11[2].toString();
							String score = value123.substring(0, value123.lastIndexOf("%"));
							//// System.out.println("score == " + score);
							jsonrow.put("rulematch", "Yes");
							if (Integer.valueOf(objects1[11].toString()) > 5 && Integer.valueOf(score) > 50) {
								List<Object[]> lis111 = getSession().createSQLQuery(
										"SELECT action_id,action_name from siem_action_for_events WHERE ip_address='"
												+ ip1 + "' AND source_ip='" + objects1[2] + "' AND param='"
												+ objects1[6] + "'")
										.list();
								if (lis111.size() != 0) {
									for (Object[] objects111 : lis111) {
										jsonrow.put("actionTaken",
												"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='actionTakenDetails(\""
														+ objects111[0] + "\")'>" + objects11[3].toString() + " "
														+ objects111[0] + "</a>");
									}
								} else {
									jsonrow.put("actionTaken", "No");
								}
							} else {
								jsonrow.put("actionTaken", "No");
							}
							if (objects1[2].toString().equalsIgnoreCase("NA")) {
								jsonrow.put("scoreReputation", "0");
							} else {
								jsonrow.put("scoreReputation", score);
							}
						}
					} else {
						jsonrow.put("rulematch", "NA");
						jsonrow.put("actionTaken", "NA");
						jsonrow.put("scoreReputation", "NA");
					}
					jsonrow.put("Raw_message", objects1[16]);

					/*
					 * Criteria crit12 = getSession().createCriteria(device_all_syslogs.class);
					 * ProjectionList proListt2 = Projections.projectionList();
					 * proListt1.add(Projections.property("l_rawmsg"));
					 * crit12.setProjection(proListt1); crit12.add(Restrictions.eq("ipaddress",
					 * ip1));
					 * //System.out.println("threat in object 10..."+objects1[10].toString());
					 * crit12.add(Restrictions.eq("l_threat",objects1[10].toString()));
					 * List<Object[]> lis12 = crit12.list(); for (Object[] objects12 : lis12) {
					 * //System.out.println("inside forrrr");
					 * 
					 * }
					 */

					jarray.put(jsonrow);

				}
//				//System.out.println("counttteerr :::::>>  " + conutcheck + "jsonlenth :::::>>  " + jarray.length());

				// //System.out.println("array" + jarray);

			} catch (Exception e) {
				// System.out.println("[EXCEPTION IN LOGIN THREATS TABLE DATA : ]" + e);
				e.printStackTrace();
			}
		}
		// System.out.println("jarray :::::>> " + jarray);
		return jarray;

	}
	public JSONArray Showallthreats() {
		JSONArray histogramData = new JSONArray();
		try {
			// ... (Connection setup and date range calculation)

			// ... (Initialize the Elasticsearch client and build the range query)
			JSONObject rangeData = new JSONObject();
//			String username = "elastic"; // Replace with your Elasticsearch username
//			String password = "elastic"; // Replace with your Elasticsearch password
			int hour = 0;
			long Total = 0;
//			String connection = ConnectionElastic.getConnection();
//
//			String[] config = connection.split("~");
//			String elasticsearchip = config[0];
//			String elasticport = config[1];
//			String requesttype = config[2];
//			String username = config[3];
//			String password = config[4];
			
			
			
//			RestClientBuilder builder1 = RestClient.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), "http"))
//					.setHttpClientConfigCallback(httpClientBuilder -> {
//						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
//						credentialsProvider.setCredentials(AuthScope.ANY,
//								new UsernamePasswordCredentials(username, password));
//						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
//					});
//			RestHighLevelClient client = new RestHighLevelClient(builder1);
//			RestHighLevelClient client = ElasticConnection.getConnection();
			
			String connection = ConnectionElastic.getConnection();

			String[] config = connection.split("~");
			String elasticsearchip = config[0];
			String elasticport = config[1];
			String requesttype = config[2];
//	    String fieldname2 = fieldofset.getFieldname();
			String username = "elastic"; // Replace with your Elasticsearch username
			String password = "elastic"; // Replace with your Elasticsearch password

	//	

			RestClientBuilder builder1 = RestClient
					.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
					.setHttpClientConfigCallback(httpClientBuilder -> {
						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
						credentialsProvider.setCredentials(AuthScope.ANY,
								new UsernamePasswordCredentials(username, password));
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					});
			
			RestHighLevelClient client = new RestHighLevelClient(builder1);

			LocalDateTime now = LocalDateTime.now();
			DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss");

			for (hour = 0; hour < 24; hour++) {
				LocalDateTime startTime = LocalDateTime.of(now.getYear(), now.getMonth(), now.getDayOfMonth(), hour, 0);
				LocalDateTime endTime = startTime.plusHours(1);

				RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from(formatter.format(startTime)) // Format
																														// the
																														// start
																														// time
						.to(formatter.format(endTime)); // Format the end time

				SearchRequest searchRequest = new SearchRequest("winlogbeat-logdata2");
				searchRequest.source().query(rangeQuery);

				SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
				org.elasticsearch.search.SearchHits hits = searchResponse.getHits();
				Total = hits.getTotalHits().value;
				System.out.println("Hour: " + hour);
				System.out.println("Total hits: " + hits.getTotalHits().value);
				rangeData.put("hour", hour);
				rangeData.put("count", Total);
				histogramData.put(rangeData);
//	            
			}

//	     
		} catch (IOException e) {
			e.printStackTrace();
		}
		return histogramData;
	}

	@Override
	public JSONArray listQuery() {

		JSONArray arr = null;
		org.json.JSONObject ob = null;

		List<String> alleventdata = null;
		try {
			

//			String connection = ConnectionElastic.getConnection();
//
//			String[] config = connection.split("~");
//			String elasticsearchip = config[0];
//			String elasticport = config[1];
//			String requesttype = config[2];
//			String username = config[3];
//			String password = config[4];
			
			
			
//			RestClientBuilder builder1 = RestClient.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), "http"))
//					.setHttpClientConfigCallback(httpClientBuilder -> {
//						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
//						credentialsProvider.setCredentials(AuthScope.ANY,
//								new UsernamePasswordCredentials(username, password));
//						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
//					});

//			RestHighLevelClient client = new RestHighLevelClient(builder1);
//			RestHighLevelClient client = ElasticConnection.getConnection();
			
			String connection = ConnectionElastic.getConnection();

			String[] config = connection.split("~");
			String elasticsearchip = config[0];
			String elasticport = config[1];
			String requesttype = config[2];
//	    String fieldname2 = fieldofset.getFieldname();
			String username = "elastic"; // Replace with your Elasticsearch username
			String password = "elastic"; // Replace with your Elasticsearch password

	//	

			RestClientBuilder builder1 = RestClient
					.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
					.setHttpClientConfigCallback(httpClientBuilder -> {
						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
						credentialsProvider.setCredentials(AuthScope.ANY,
								new UsernamePasswordCredentials(username, password));
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					});
			
			RestHighLevelClient client = new RestHighLevelClient(builder1);
	        // Create a search request
	        SearchRequest searchRequest = new SearchRequest("kqlquerykqlmaster");
	        SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();

	        // Use a match_all query to retrieve all documents
	        sourceBuilder.query(QueryBuilders.matchAllQuery());

	        // Add a terms aggregation to find distinct values
	        sourceBuilder.aggregation(
	                AggregationBuilders.terms("distinct_values").field("kqlquery.keyword")
	        );

	        searchRequest.source(sourceBuilder);

	        // Execute the search request
	        SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);

	        // Get the terms aggregation result
	        Terms distinctValues = searchResponse.getAggregations().get("distinct_values");

	        // Iterate over the distinct values
	        arr=new JSONArray();
	        for (Terms.Bucket bucket : distinctValues.getBuckets()) {
	        	ob=new org.json.JSONObject();
	        	ob.put("kqlquery",bucket.getKeyAsString());
//	            String distinctValue = ;
//	            long docCount = bucket.getDocCount();
//	            System.out.println("Distinct Value: " + distinctValue );
	        	arr.put(ob);
	        }

	        // Close the Elasticsearch client when done
	        client.close();
	    
			
			
		} catch (Exception e) {
			// TODO: handle exception
		}
		return arr;

	}

	@Override
	public JSONArray EventsPerHour() {
//		JSONArray arr = new JSONArray();
//		JSONObject ob = null;
//
//		try {
//			// Initialize your Elasticsearch client
//			String username = "elastic"; // Replace with your Elasticsearch username
//			String password = "elastic"; // Replace with your Elasticsearch password
//
//			RestClientBuilder builder = RestClient.builder(new HttpHost("192.168.0.48", 9200, "http"))
//					.setHttpClientConfigCallback(httpClientBuilder -> {
//						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
//						credentialsProvider.setCredentials(AuthScope.ANY,
//								new UsernamePasswordCredentials(username, password));
//						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
//					});
//
//			SearchRequest searchRequest = null;
//			RestHighLevelClient client = new RestHighLevelClient(builder);
//
//			DateHistogramAggregationBuilder dateHistogramAggregation = AggregationBuilders
//					.dateHistogram("hours_wise_data").field("@timestamp").calendarInterval(DateHistogramInterval.HOUR)
//					.format("H").minDocCount(0); // Include empty buckets
//
//			// Build the search request
//			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder()
//					.query(QueryBuilders.rangeQuery("@timestamp").gte("now-24h") // Example: Greater than or equal to 24
//																				// hours ago
//							.lte("now") // Example: Less than or equal to current hour
//					).aggregation(dateHistogramAggregation);
//
//			searchRequest = new SearchRequest("winlogbeat-logdata2") // Replace with your index name
//					.source(searchSourceBuilder);
//
//			SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
//
//			Histogram histogramAggregation = searchResponse.getAggregations().get("hours_wise_data");
//			for (Histogram.Bucket bucket : histogramAggregation.getBuckets()) {
////				System.out.println("Hour: " + bucket.getKeyAsString() + ", Count: " + bucket.getDocCount().);
//
//				long timestamp = Long.parseLong(bucket.getKeyAsString());
//				ob = new JSONObject();
//				ob.put("name", timestamp);
//				ob.put("count", bucket.getDocCount());
//
//				arr.put(ob);
//			}
//           System.out.println("json array::"+arr);
//
//			client.close();
//		} catch (Exception e) {
//			// TODO: handle exception
//			e.printStackTrace();
//		}
//
//		return arr;
//		String connection = ConnectionElastic.getConnection();
//
//		String[] config = connection.split("~");
//		String elasticsearchip = config[0];
//		String elasticport = config[1];
//		String requesttype = config[2];
//		String username = config[3];
//		String password = config[4];
		
		
		
//		RestClientBuilder builder1 = RestClient.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), "http"))
//				.setHttpClientConfigCallback(httpClientBuilder -> {
//					BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
//					credentialsProvider.setCredentials(AuthScope.ANY,
//							new UsernamePasswordCredentials(username, password));
//					return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
//				});

//		RestHighLevelClient client = new RestHighLevelClient(builder1);
//		RestHighLevelClient client = ElasticConnection.getConnection();
		
		String connection = ConnectionElastic.getConnection();

		String[] config = connection.split("~");
		String elasticsearchip = config[0];
		String elasticport = config[1];
		String requesttype = config[2];
//    String fieldname2 = fieldofset.getFieldname();
		String username = "elastic"; // Replace with your Elasticsearch username
		String password = "elastic"; // Replace with your Elasticsearch password

//	

		RestClientBuilder builder1 = RestClient
				.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
				.setHttpClientConfigCallback(httpClientBuilder -> {
					BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
					credentialsProvider.setCredentials(AuthScope.ANY,
							new UsernamePasswordCredentials(username, password));
					return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
				});
		
		RestHighLevelClient client = new RestHighLevelClient(builder1);

		// Create an empty JSON array to store hourly counts
		JSONArray hourlyCounts = new JSONArray();

		// Define the list of device names
		//List<String> deviceNames = Arrays.asList("192.168.0.1", "DESKTOP-V4LSM98", "DESKTOP-FMAU9PV");

		// Define the list of index names
		List<String> indexNames = Arrays.asList("filebeat-datalog12", "winlogbeat-logdata2", "filebeat-mysqllogdata1",
				"filebeat-apachelogdata1", "filebeat-mssqlogdata1");

		// Combine hourly counts for all indices
		combineHourlyCounts(indexNames, DeviceType.list, client, hourlyCounts);

		// Print the combined hourly counts
		System.out.println(hourlyCounts);

		// Close the Elasticsearch client
		try {
			client.close();
		} catch (IOException e) {
			e.printStackTrace();
		}
		return hourlyCounts;
	}

//	private static String getRelativeResourcePath(String resource) throws FileNotFoundException {
//
//        String d = "D:\\Siem\\server agent\\21-9-2021\\SecureITSIEM\\SecureITSIEM\\src\\config.properties";
//
////        if (resource == null || resource.equals("")) {
////            throw new IllegalArgumentException(resource);
////        }
////
////        URL url = ElasticSearchRun.class.getClassLoader().getResource(resource);
////
////        if (url == null) {
////            throw new FileNotFoundException(resource);
////        }
//
//        return d;
//    }
	
	private static void combineHourlyCounts(List<String> indexNames, List<String> deviceNames,
			RestHighLevelClient client, JSONArray hourlyCounts) {
		try {
// Get the current date in the desired format
			SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
			String currentDate = sdf.format(new Date());

// Create a list to store the counts for all hours in a day, initialized with 0
			List<Long> allHourCounts = new ArrayList<>(Collections.nCopies(24, 0L));

// Build the date histogram aggregation
			DateHistogramAggregationBuilder dateHistogramAggregation = AggregationBuilders
					.dateHistogram("hours_wise_data").field("@timestamp").calendarInterval(DateHistogramInterval.HOUR)
					.format("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'").minDocCount(1); // Set minDocCount to 1 to exclude hours
																			// with no data

// Loop through each index
			for (String indexName : indexNames) {
// Build the search request for the current index
				SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder().query(QueryBuilders.boolQuery()
						.filter(QueryBuilders.rangeQuery("@timestamp").gte(currentDate + "T00:00:00.000Z") // Start of
																											// the
								.lte(currentDate + "T23:59:59.999Z") // End of the day
						)).aggregation(dateHistogramAggregation);

				SearchRequest searchRequest = new SearchRequest(indexName).source(searchSourceBuilder);

				SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);

// Get the hourly counts for the current index
				List<Long> indexHourlyCounts = getHourlyCounts(searchResponse);

// Add the counts to the corresponding hours
				for (int i = 0; i < 24; i++) {
					allHourCounts.set(i, allHourCounts.get(i) + indexHourlyCounts.get(i));
				}
			}

// Convert the combined hour counts to JSON objects
			List<String> allHours = new ArrayList<>();
			for (int i = 0; i < 24; i++) {
				allHours.add(String.format("%02d:00", i)); // Format as "00:00" to "23:00"
			}

			for (int i = 0; i < 24; i++) {
				JSONObject hourCount = new JSONObject();
				hourCount.put("name", allHours.get(i));
				hourCount.put("count", allHourCounts.get(i));

				hourlyCounts.put(hourCount);
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
	}
	private static List<Long> getHourlyCounts(SearchResponse response) {
		List<Long> hourlyCounts = new ArrayList<>(Collections.nCopies(24, 0L));

		Histogram histogramAggregation = response.getAggregations().get("hours_wise_data");

		for (Histogram.Bucket entry : histogramAggregation.getBuckets()) {
			String dateString = entry.getKeyAsString();
			Instant instant = Instant.parse(dateString);
			ZoneId zoneId = ZoneId.of("Asia/Kolkata"); // Adjust to your time zone
			ZonedDateTime zonedDateTime = instant.atZone(zoneId);
			int hour = zonedDateTime.getHour();

// Add the count to the corresponding hour
			hourlyCounts.set(hour, hourlyCounts.get(hour) + entry.getDocCount());
		}

		return hourlyCounts;
	}

}