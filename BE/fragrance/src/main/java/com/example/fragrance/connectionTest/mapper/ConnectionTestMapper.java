package com.example.fragrance.connectionTest.mapper;

import org.apache.ibatis.annotations.Mapper;
import java.util.List;

@Mapper
public interface ConnectionTestMapper {

	List<String> showTables();
}