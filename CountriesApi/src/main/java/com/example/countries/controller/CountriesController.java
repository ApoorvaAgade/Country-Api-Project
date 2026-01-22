package com.example.countries.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;


@CrossOrigin(origins="http://localhost:5173")
@RestController
public class CountriesController {
	private final RestTemplate restTemplate = new RestTemplate();
	
	@GetMapping("/api/countries")
	public Object getCountries(@RequestParam(required = false) String name) {
		String url = "https://api.first.org/data/v1/countries";
		if(name != null && !name.isEmpty()) {
			url= "https://api.first.org/data/v1/countries?country=" + name;
		}
		return restTemplate.getForObject(url, Object.class);
	}
}