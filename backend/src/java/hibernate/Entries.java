package hibernate;

import javax.persistence.*;
import java.io.Serializable;
import java.util.Date;

@Entity
@Table(name = "entries")
public class Entries implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private int id;

   
   

    @Column(name = "title", nullable = false, length = 50)
    private String title;

    @ManyToOne
    @JoinColumn(name = "rating_no", referencedColumnName = "id", nullable = false)
    private Ratings rating;

    @Lob
    @Column(name = "description", nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(name = "sketch", nullable = false, length = 50)
    private String sketch;
    
     @Column(name = "created_date")
    private Date joined_date;

    
    public Entries() {}

    public Entries(String title, Ratings rating, String description, String sketch, Date date) {
        this.title = title;
        this.rating = rating;
        this.description = description;
        this.sketch = sketch;
        this.joined_date = date;
    }

    
    /**
     * @return the id
     */
    public int getId() {
        return id;
    }

    /**
     * @param id the id to set
     */
    public void setId(int id) {
        this.id = id;
    }

    /**
     * @return the date
     */
   


    /**
     * @return the title
     */
    public String getTitle() {
        return title;
    }

    /**
     * @param title the title to set
     */
    public void setTitle(String title) {
        this.title = title;
    }

    /**
     * @return the rating
     */
    public Ratings getRating() {
        return rating;
    }

    /**
     * @param rating the rating to set
     */
    public void setRating(Ratings rating) {
        this.rating = rating;
    }

    /**
     * @return the description
     */
    public String getDescription() {
        return description;
    }

    /**
     * @param description the description to set
     */
    public void setDescription(String description) {
        this.description = description;
    }

    /**
     * @return the sketch
     */
    public String getSketch() {
        return sketch;
    }

    /**
     * @param sketch the sketch to set
     */
    public void setSketch(String sketch) {
        this.sketch = sketch;
    }

    /**
     * @return the joined_date
     */
    public Date getJoined_date() {
        return joined_date;
    }

    /**
     * @param joined_date the joined_date to set
     */
    public void setJoined_date(Date joined_date) {
        this.joined_date = joined_date;
    }

    /**
     * @return the createdAt
     */
 

    

}