package dev.hamza.controllers;

import io.micronaut.http.annotation.Controller;
import io.micronaut.http.annotation.Get;

@Controller("/status")
public class ServerController
{
    @Get
    public String serverStatus()
    {
        return "Server running on port 8000";
    }
}
