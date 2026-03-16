package com.example.fragrance.connectionTest.controller;

import com.example.fragrance.connectionTest.mapper.ConnectionTestMapper;
import lombok.RequiredArgsConstructor;

import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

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

	// GET /api/test/all
	// postgres, redis 연결 테스트
	@GetMapping("/all")
	public ResponseEntity<Map<String, Object>> testAll() {
		Map<String, Object> result = new HashMap<>();
		result.put("postgres", testPostgres());
		result.put("redis", testRedis());
		return ResponseEntity.ok(result);
	}

	@GetMapping("/postgres")
	public ResponseEntity<Map<String, Object>> testPostgresEndpoint() {
		return ResponseEntity.ok(testPostgres());
	}

	private Map<String, Object> testPostgres() {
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

}