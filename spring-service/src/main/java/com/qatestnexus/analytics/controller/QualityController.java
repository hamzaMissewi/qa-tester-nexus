package com.qatestnexus.analytics.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
public class QualityController {

    @GetMapping("/api/quality-score")
    public Map<String, Object> getQualityScore(@RequestParam(defaultValue = "0") int total,
                                               @RequestParam(defaultValue = "0") int passed,
                                               @RequestParam(defaultValue = "0") int failed) {
        int score = total == 0 ? 0 : (int) ((passed / (double) total) * 100);
        Map<String, Object> data = new HashMap<>();
        data.put("total", total);
        data.put("passed", passed);
        data.put("failed", failed);
        data.put("score", score);
        data.put("riskLevel", score > 85 ? "LOW" : score > 60 ? "MEDIUM" : "HIGH");
        data.put("insight", score > 85 ? "Test maturity is strong." : score > 60 ? "Stability improving." : "Action required on regressions.");
        return data;
    }
}
