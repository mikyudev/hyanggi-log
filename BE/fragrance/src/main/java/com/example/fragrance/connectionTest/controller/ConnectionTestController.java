package com.example.fragrance.connectionTest.controller;

import com.example.fragrance.connectionTest.mapper.ConnectionTestMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

@RestController
@RequestMapping("/api/test")
@RequiredArgsConstructor
public class ConnectionTestController {

	private final ConnectionTestMapper connectionTestMapper;
	private final StringRedisTemplate redisTemplate;

	@Value("${spring.ai.vectorstore.chroma.client.host}")
	private String chromaHost;

	@Value("${spring.ai.vectorstore.chroma.client.port}")
	private int chromaPort;

	// GET /api/test/all
	// mysql, redis, chromadb 컨테이너 연결 테스트
	@GetMapping("/all")
	public ResponseEntity<Map<String, Object>> testAll() {
		Map<String, Object> result = new HashMap<>();
		result.put("mysql", testMySQL());
		result.put("redis", testRedis());
		result.put("chromadb", testChromaDB());
		return ResponseEntity.ok(result);
	}

	// mysql 테이블 목록 조회
	@GetMapping("/mysql")
	public ResponseEntity<Map<String, Object>> testMySQLEndpoint() {
		return ResponseEntity.ok(testMySQL());
	}

	private Map<String, Object> testMySQL() {
		Map<String, Object> result = new HashMap<>();
		try {
			List<String> tables = connectionTestMapper.showTables();
			result.put("status", "ok");
			result.put("tables", tables);
		} catch (Exception e) {
			result.put("status", "fail");
			result.put("error", e.getMessage());
		}
		return result;
	}

	// redis 키 조회
	@GetMapping("/redis")
	private Map<String, Object> testRedis() {
		Map<String, Object> result = new HashMap<>();
		try {
			// // 테스트용 키 저장
			// redisTemplate.opsForValue().set("connection-test", "ok");

			// 저장된 키 전체 조회
			Set<String> keys = redisTemplate.keys("*");
			Map<String, String> values = new HashMap<>();

			if (keys != null) {
				for (String key : keys) {
					values.put(key, redisTemplate.opsForValue().get(key));
				}
			}

			result.put("status", "ok");
			result.put("keys", values);
		} catch (Exception e) {
			result.put("status", "fail");
			result.put("error", e.getMessage());
		}
		return result;
	}

	// chromadb heartbeat 호출
	@GetMapping("/chromadb")
	public ResponseEntity<Map<String, Object>> testChromaDBEndpoint() {
		return ResponseEntity.ok(testChromaDB());
	}

	private Map<String, Object> testChromaDB() {
		Map<String, Object> result = new HashMap<>();
		try {
			String url = String.format("%s:%d/api/v2/tenants/default_tenant/databases/default_database/collections", chromaHost, chromaPort);

			RestTemplate restTemplate = new RestTemplate();
			HttpEntity<Void> entity = new HttpEntity<>(new HttpHeaders());

			ResponseEntity<String> response = restTemplate.exchange(
				url, HttpMethod.GET, entity, String.class
			);

			result.put("status", response.getStatusCode().is2xxSuccessful() ? "ok" : "fail");
			result.put("collections", response.getBody());
		} catch (Exception e) {
			result.put("status", "fail");
			result.put("error", e.getMessage());
		}
		return result;
	}
}