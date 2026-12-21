package com.meetingai.backend.service;

import com.meetingai.backend.entity.Meeting;
import com.meetingai.backend.repository.MeetingRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class MeetingService {

    private final MeetingRepository meetingRepository;

    private final Path uploadDirectory = Paths.get("uploads");

    public MeetingService(MeetingRepository meetingRepository) {
        this.meetingRepository = meetingRepository;
    }

    public Meeting uploadMeeting(
            MultipartFile file,
            String title,
            Long userId) throws IOException {

        if (file.isEmpty()) {
            throw new IllegalArgumentException("Please select a file");
        }

        String originalFileName = file.getOriginalFilename();

        if (originalFileName == null) {
            throw new IllegalArgumentException("Invalid file name");
        }

        String extension = originalFileName.substring(
                originalFileName.lastIndexOf(".") + 1
        ).toLowerCase();

        if (!extension.matches("mp4|avi|mov|mkv|mp3|wav|webm")) {
            throw new IllegalArgumentException("Unsupported file format");
        }

        Files.createDirectories(uploadDirectory);

        String storedFileName = UUID.randomUUID() + "." + extension;

        Path filePath = uploadDirectory.resolve(storedFileName);

        Files.copy(
                file.getInputStream(),
                filePath,
                StandardCopyOption.REPLACE_EXISTING
        );

        Meeting meeting = new Meeting();

        meeting.setUserId(userId);
        meeting.setTitle(title);
        meeting.setFileName(originalFileName);
        meeting.setFilePath(filePath.toString());
        meeting.setMeetingDate(LocalDateTime.now());
        meeting.setStatus("UPLOADED");

        return meetingRepository.save(meeting);
    }
}