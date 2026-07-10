package dev.hamza.controllers;

import io.micronaut.http.annotation.Controller;
import io.micronaut.http.annotation.Get;

@Controller("/student")
public class StudentController
{

    @Get
    public studentData getStudentInfo()
    {
        return new studentData("Hamza","Internship","Flyrank AI");
    }

}


