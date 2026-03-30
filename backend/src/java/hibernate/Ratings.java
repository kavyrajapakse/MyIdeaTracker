package hibernate;

import javax.persistence.*;
import java.io.Serializable;

@Entity
@Table(name = "rating")
public class Ratings implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private int id;

    @Column(name = "num", nullable = false, length = 50)
    private String num;

    public Ratings() {}

    public Ratings(String rating) {
        this.num = rating;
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
     * @return the num
     */
    public String getNum() {
        return num;
    }

    /**
     * @param num the num to set
     */
    public void setNum(String num) {
        this.num = num;
    }
    
    

    

    
}