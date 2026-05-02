package com.civicconnect;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class CivicconnectBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(CivicconnectBackendApplication.class, args);
	}

}
