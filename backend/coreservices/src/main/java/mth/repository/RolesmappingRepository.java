package mth.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import mth.models.Rolesmapping;

@Repository
public interface RolesmappingRepository extends JpaRepository<Rolesmapping, Long> {

    @Query("select R.mid from Rolesmapping R where R.role = :role")	
    List<Long> findMidsByRole(@Param("role") Long role);

    @Modifying
    @Query("delete from Rolesmapping R where R.role = :role")
    void deleteByRole(@Param("role") Long role);
}