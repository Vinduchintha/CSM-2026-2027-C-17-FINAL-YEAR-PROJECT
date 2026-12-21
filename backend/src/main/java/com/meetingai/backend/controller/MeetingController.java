package com.meetingai.backend.controller;

import com.meetingai.backend.entity.Meeting;
import com.meetingai.backend.service.MeetingService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@RestController
@RequestMapping("/api/meetings")
@CrossOrigin(origins = "http://localhost:5173")
public class MeetingController {

    private final MeetingService meetingService;

    public MeetingController(MeetingService meetingService) {
        this.meetingService = meetingService;
    }

    @PostMapping("/upload")
    public ResponseEntity<?> uploadMeeting(
            @RequestParam("file") MultipartFile file,
            @RequestParam("title") String title,
            @RequestParam("userId") Long userId) {

        try {
            Meeting meeting = meetingService.uploadMeeting(
                    file, title, userId
            );

            return ResponseEntity.ok(meeting);

        } catch (IOException | IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}