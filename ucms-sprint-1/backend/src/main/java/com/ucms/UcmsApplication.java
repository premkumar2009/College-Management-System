package com.ucms;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;

@SpringBootApplication
@EnableFeignClients
public class UcmsApplication {

    public static void main(String[] args) {
        SpringApplication.run(UcmsApplication.class, args);
    }

}