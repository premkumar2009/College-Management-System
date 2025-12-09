package com.ucms.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.License;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SwaggerConfig {
    
    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("UCMS - Unified College Management System API")
                        .version("1.0")
                        .description("Comprehensive API documentation for UCMS")
                        .contact(new Contact()
                                .name("UCMS Team")
                                .email("support@ucms.edu")
                                .url("https://ucms.edu"))
                        .license(new License()
                                .name("Apache 2.0")
                                .url("http://springdoc.org")));
    }
}