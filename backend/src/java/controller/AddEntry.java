/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/Servlet.java to edit this template
 */
package controller;

import hibernate.Entries;
import hibernate.HibernateUtil;
import hibernate.Ratings;
import java.io.File;
import java.io.IOException;
import java.io.PrintWriter;
import java.nio.file.Files;
import javax.servlet.ServletException;
import javax.servlet.annotation.MultipartConfig;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.Part;
import java.nio.file.StandardCopyOption;
import java.util.Date;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;

/**
 *
 * @author Kavithma
 */
@WebServlet(name = "AddEntry", urlPatterns = {"/AddEntry"})
@MultipartConfig
public class AddEntry extends HttpServlet {

    private static final String UPLOAD_PATH = "sketch";

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        String title = request.getParameter("title");
        String content = request.getParameter("content");
        String selectedRating = request.getParameter("rating");

        Part filePart = request.getPart("sketch");

        String appPath = getServletContext().getRealPath("");
        String newPath = appPath.replace("build" + File.separator + "web", "web" + File.separator + UPLOAD_PATH);
        
        File uploadDir = new File(newPath);
        if(!uploadDir.exists()){
            uploadDir.mkdir();
        }
        
        String fileName = System.currentTimeMillis() + "_sketch.jpg";
        
        File sketch = new File(uploadDir, fileName);
        Files.copy(filePart.getInputStream(), sketch.toPath(), StandardCopyOption.REPLACE_EXISTING);
        
        Session s = HibernateUtil.getSessionFactory().openSession();
        
        Ratings rating = (Ratings)s.get(Ratings.class, Integer.valueOf(selectedRating));
        
        s.save(new Entries(title, rating, content, fileName, new Date()));
        s.beginTransaction().commit();
        
        response.getWriter().write("done");
        response.setStatus(HttpServletResponse.SC_OK);
        
    }

}
