// =========================================================================
// TEST PAPER CONFIGURATION — AP Computer Science A Practice FRQ Set
// =========================================================================
const EXAM_CONFIG = {
  badgeText: "AP CSA PRACTICE",
  title: "AP Computer Science A — ArrayList & Object Pairing FRQs",
  durationMinutes: 90,
  storageKeyPrefix: "apcsa_frq_pairing_set1",
  googleSheetWebAppUrl: "https://script.google.com/macros/s/AKfycbxG-jULp4DHSwdXGwrbuBR8XAvpzBkqIGXI2ZymjzsUYmTijS72CHNO6fP8o87Hj_f85w/exec"
};

const QUESTIONS = [
  {
    id: 1,
    type: "code",
    marks: 9,
    fileName: "FlightManifest.java",
    title: "Question 1: FlightManifest and Passenger Seating",
    body: `<p>This question involves managing passengers on a flight and pairing adjacent passengers into travel companions. Passengers and flight manifests are represented by the <span class="inline-code">Passenger</span> and <span class="inline-code">FlightManifest</span> classes.</p>
           <div class="prompt-snippet">public class Passenger
{
    private String name;
    private int seatNumber;

    /** Assigns n to name and seat to seatNumber */
    public Passenger(String n, int seat)
    { /* implementation not shown */ }

    public String getName() { /* implementation not shown */ }
    public int getSeatNumber() { /* implementation not shown */ }
}

public class Pair
{
    public Pair(Passenger first, Passenger second)
    { /* implementation not shown */ }
}

public class FlightManifest
{
    /** List of passengers ordered by increasing seatNumber */
    private ArrayList&lt;Passenger&gt; passengerList;

    /** Initializes passengerList as described in part (a) */
    public FlightManifest(String[] names, int startSeat)
    { /* to be implemented in part (a) */ }

    /** Pairs adjacent passengers as described in part (b) */
    public ArrayList&lt;Pair&gt; createSeatPairs()
    { /* to be implemented in part (b) */ }
}</div>
           <p><strong>Part (a):</strong> Write the constructor for the <span class="inline-code">FlightManifest</span> class. The constructor should initialize <span class="inline-code">passengerList</span> to contain one <span class="inline-code">Passenger</span> object for each name in <span class="inline-code">names</span>, preserving the order of <span class="inline-code">names</span>. The first passenger is assigned <span class="inline-code">startSeat</span>, and each subsequent passenger is assigned a seat number 1 greater than the previous passenger.</p>
           <p><strong>Part (b):</strong> Write the <span class="inline-code">FlightManifest</span> method <span class="inline-code">createSeatPairs</span>. The method returns a new <span class="inline-code">ArrayList&lt;Pair&gt;</span> by pairing consecutive passengers in <span class="inline-code">passengerList</span> (index 0 with index 1, index 2 with index 3, and so on). If <span class="inline-code">passengerList</span> contains an odd number of passengers, the last passenger in the list is ignored and not paired. <span class="inline-code">passengerList</span> must remain unchanged.</p>`,
    starterCode: `import java.util.ArrayList;

public class FlightManifest {
    private ArrayList<Passenger> passengerList;

    // Part (a)
    public FlightManifest(String[] names, int startSeat) {
        
    }

    // Part (b)
    public ArrayList<Pair> createSeatPairs() {
        
    }
}`
  },
  {
    id: 2,
    type: "code",
    marks: 9,
    fileName: "RelayTeam.java",
    title: "Question 2: RelayTeam and Runner Hand-offs",
    body: `<p>This question involves organizing runners on a track relay team and creating baton hand-off pairs between consecutive runners. Runners and relay teams are represented by the <span class="inline-code">Runner</span>, <span class="inline-code">Handoff</span>, and <span class="inline-code">RelayTeam</span> classes.</p>
           <div class="prompt-snippet">public class Runner
{
    private String athleteName;
    private double splitTime;

    public Runner(String name, double time)
    { /* implementation not shown */ }

    public double getSplitTime() { /* implementation not shown */ }
}

public class Handoff
{
    public Handoff(Runner incoming, Runner outgoing)
    { /* implementation not shown */ }
}

public class RelayTeam
{
    private ArrayList&lt;Runner&gt; lineup;

    /** Initializes lineup as described in part (a) */
    public RelayTeam(String[] names, double[] times)
    { /* to be implemented in part (a) */ }

    /** Creates consecutive handoffs as described in part (b) */
    public ArrayList&lt;Handoff&gt; buildHandoffs()
    { /* to be implemented in part (b) */ }
}</div>
           <p><strong>Part (a):</strong> Write the <span class="inline-code">RelayTeam</span> constructor. <em>Precondition:</em> <span class="inline-code">names.length == times.length</span> and <span class="inline-code">names.length &gt;= 1</span>. Initialize <span class="inline-code">lineup</span> to contain <span class="inline-code">Runner</span> objects corresponding to each index in <span class="inline-code">names</span> and <span class="inline-code">times</span>, in the same order.</p>
           <p><strong>Part (b):</strong> Write the method <span class="inline-code">buildHandoffs</span>. Each runner in <span class="inline-code">lineup</span> (except the last) passes the baton to the runner immediately following them. Return a new <span class="inline-code">ArrayList&lt;Handoff&gt;</span> containing all consecutive pairs: (runner 0, runner 1), (runner 1, runner 2), ..., (runner n-2, runner n-1). If <span class="inline-code">lineup</span> has only 1 runner, return an empty list. Do not modify <span class="inline-code">lineup</span>.</p>`,
    starterCode: `import java.util.ArrayList;

public class RelayTeam {
    private ArrayList<Runner> lineup;

    // Part (a)
    public RelayTeam(String[] names, double[] times) {
        
    }

    // Part (b)
    public ArrayList<Handoff> buildHandoffs() {
        
    }
}`
  },
  {
    id: 3,
    type: "code",
    marks: 9,
    fileName: "Playlist.java",
    title: "Question 3: Playlist and Song Transitions",
    body: `<p>This question involves building a digital music playlist from track titles and generating smooth crossfade transitions between short and long tracks.</p>
           <div class="prompt-snippet">public class Song
{
    private String title;
    private int durationSeconds;

    public Song(String t, int sec)
    { /* implementation not shown */ }

    public int getDurationSeconds() { /* implementation not shown */ }
}

public class Crossfade
{
    public Crossfade(Song first, Song second)
    { /* implementation not shown */ }
}

public class Playlist
{
    private ArrayList&lt;Song&gt; tracks;

    /** Initializes tracks as described in part (a) */
    public Playlist(String[] titles, int baseDuration)
    { /* to be implemented in part (a) */ }

    /** Pairs shortest remaining with longest remaining as described in part (b) */
    public ArrayList&lt;Crossfade&gt; generateMix()
    { /* to be implemented in part (b) */ }
}</div>
           <p><strong>Part (a):</strong> Write the <span class="inline-code">Playlist</span> constructor. Initialize <span class="inline-code">tracks</span> so that each element in <span class="inline-code">titles</span> becomes a <span class="inline-code">Song</span> object. The song at index <span class="inline-code">k</span> has duration <span class="inline-code">baseDuration + 15 * k</span>. Keep the original order of <span class="inline-code">titles</span>.</p>
           <p><strong>Part (b):</strong> Write <span class="inline-code">generateMix</span>. Assume <span class="inline-code">tracks</span> is sorted in ascending order of <span class="inline-code">durationSeconds</span>. Pair the shortest song with the longest song, the second-shortest with the second-longest, and so on. If <span class="inline-code">tracks</span> has an odd number of songs, ignore the median (middle) song. Return the resulting <span class="inline-code">ArrayList&lt;Crossfade&gt;</span> without altering <span class="inline-code">tracks</span>.</p>`,
    starterCode: `import java.util.ArrayList;

public class Playlist {
    private ArrayList<Song> tracks;

    // Part (a)
    public Playlist(String[] titles, int baseDuration) {
        
    }

    // Part (b)
    public ArrayList<Crossfade> generateMix() {
        
    }
}`
  },
  {
    id: 4,
    type: "code",
    marks: 9,
    fileName: "MentorshipProgram.java",
    title: "Question 4: MentorshipProgram and Student Pairing",
    body: `<p>This question involves enrolling students into a mentorship cohort and pairing senior students with junior students.</p>
           <div class="prompt-snippet">public class Student
{
    private String name;
    private int credits;

    public Student(String n, int c)
    { /* implementation not shown */ }

    public int getCredits() { /* implementation not shown */ }
}

public class MentorshipPair
{
    public MentorshipPair(Student mentor, Student mentee)
    { /* implementation not shown */ }
}

public class MentorshipProgram
{
    /** Ordered from highest credits to lowest credits */
    private ArrayList&lt;Student&gt; cohort;

    /** Initializes cohort as described in part (a) */
    public MentorshipProgram(ArrayList&lt;String&gt; names, int maxCredits)
    { /* to be implemented in part (a) */ }

    /** Pairs top half with bottom half as described in part (b) */
    public ArrayList&lt;MentorshipPair&gt; assignMentors()
    { /* to be implemented in part (b) */ }
}</div>
           <p><strong>Part (a):</strong> Write the <span class="inline-code">MentorshipProgram</span> constructor. Initialize <span class="inline-code">cohort</span> from the <span class="inline-code">ArrayList&lt;String&gt; names</span>. The student at index 0 receives <span class="inline-code">maxCredits</span>, and each subsequent student receives 5 fewer credits than the preceding student (i.e., <span class="inline-code">maxCredits - 5 * i</span>).</p>
           <p><strong>Part (b):</strong> Write <span class="inline-code">assignMentors</span>. Divide <span class="inline-code">cohort</span> into two halves. If <span class="inline-code">cohort.size()</span> is even (<span class="inline-code">2m</span>), pair index 0 with index <span class="inline-code">m</span>, index 1 with index <span class="inline-code">m + 1</span>, ..., index <span class="inline-code">m - 1</span> with index <span class="inline-code">2m - 1</span>. If <span class="inline-code">cohort.size()</span> is odd (<span class="inline-code">2m + 1</span>), ignore the lowest-credit student at the very end of <span class="inline-code">cohort</span> and pair the first <span class="inline-code">2m</span> students using the same split-half rule. Leave <span class="inline-code">cohort</span> unchanged.</p>`,
    starterCode: `import java.util.ArrayList;

public class MentorshipProgram {
    private ArrayList<Student> cohort;

    // Part (a)
    public MentorshipProgram(ArrayList<String> names, int maxCredits) {
        
    }

    // Part (b)
    public ArrayList<MentorshipPair> assignMentors() {
        
    }
}`
  },
  {
    id: 5,
    type: "code",
    marks: 9,
    fileName: "ChessLeague.java",
    title: "Question 5: ChessLeague and Swiss-System Pairing",
    body: `<p>This question involves initializing players in a chess club and pairing players with similar ratings, skipping the lowest-rated player when the count is odd.</p>
           <div class="prompt-snippet">public class ChessPlayer
{
    private String handle;
    private int rating;

    public ChessPlayer(String h, int r)
    { /* implementation not shown */ }

    public int getRating() { /* implementation not shown */ }
}

public class Game
{
    public Game(ChessPlayer white, ChessPlayer black)
    { /* implementation not shown */ }
}

public class ChessLeague
{
    /** Ordered from highest rating to lowest rating */
    private ArrayList&lt;ChessPlayer&gt; standings;

    /** Initializes standings as described in part (a) */
    public ChessLeague(String[] handles, int[] ratings)
    { /* to be implemented in part (a) */ }

    /** Pairs adjacent rated players as described in part (b) */
    public ArrayList&lt;Game&gt; pairRound()
    { /* to be implemented in part (b) */ }
}</div>
           <p><strong>Part (a):</strong> Write the <span class="inline-code">ChessLeague</span> constructor. <em>Precondition:</em> <span class="inline-code">handles.length == ratings.length</span>. Populate <span class="inline-code">standings</span> with <span class="inline-code">ChessPlayer</span> objects in reverse order of the input arrays (so the last element of <span class="inline-code">handles</span> and <span class="inline-code">ratings</span> becomes index 0 of <span class="inline-code">standings</span>).</p>
           <p><strong>Part (b):</strong> Write <span class="inline-code">pairRound</span>. Pair adjacent players in <span class="inline-code">standings</span>: index 0 with index 1, index 2 with index 3, etc. However, if <span class="inline-code">standings</span> has an odd number of players, the player with the lowest rating (at the end of <span class="inline-code">standings</span>) receives a bye and is not included in any <span class="inline-code">Game</span>. Return the new <span class="inline-code">ArrayList&lt;Game&gt;</span> without modifying <span class="inline-code">standings</span>.</p>`,
    starterCode: `import java.util.ArrayList;

public class ChessLeague {
    private ArrayList<ChessPlayer> standings;

    // Part (a)
    public ChessLeague(String[] handles, int[] ratings) {
        
    }

    // Part (b)
    public ArrayList<Game> pairRound() {
        
    }
}`
  },
  {
    id: 6,
    type: "code",
    marks: 9,
    fileName: "InventoryBin.java",
    title: "Question 6: InventoryBin and Pallet Consolidation",
    body: `<p>This question involves cataloging warehouse crates and pairing light crates with heavy crates so each pallet stays balanced.</p>
           <div class="prompt-snippet">public class Crate
{
    private String sku;
    private double weight;

    public Crate(String s, double w)
    { /* implementation not shown */ }

    public double getWeight() { /* implementation not shown */ }
}

public class Pallet
{
    public Pallet(Crate a, Crate b)
    { /* implementation not shown */ }
}

public class InventoryBin
{
    /** Ordered from lightest to heaviest weight */
    private ArrayList&lt;Crate&gt; crates;

    /** Initializes crates as described in part (a) */
    public InventoryBin(String[] skus, double unitWeight)
    { /* to be implemented in part (a) */ }

    /** Pairs crates onto pallets as described in part (b) */
    public ArrayList&lt;Pallet&gt; loadPallets()
    { /* to be implemented in part (b) */ }
}</div>
           <p><strong>Part (a):</strong> Write the <span class="inline-code">InventoryBin</span> constructor. Initialize <span class="inline-code">crates</span> with one <span class="inline-code">Crate</span> per SKU in <span class="inline-code">skus</span>. The weight of the crate at index <span class="inline-code">i</span> is <span class="inline-code">unitWeight * (i + 1)</span>.</p>
           <p><strong>Part (b):</strong> Write <span class="inline-code">loadPallets</span>. If <span class="inline-code">crates.size()</span> is even, pair the lightest crate with the heaviest crate, second-lightest with second-heaviest, etc. If <span class="inline-code">crates.size()</span> is odd, ignore the heaviest crate (at the last index) and pair the remaining crates using the even rule. Return the <span class="inline-code">ArrayList&lt;Pallet&gt;</span> without changing <span class="inline-code">crates</span>.</p>`,
    starterCode: `import java.util.ArrayList;

public class InventoryBin {
    private ArrayList<Crate> crates;

    // Part (a)
    public InventoryBin(String[] skus, double unitWeight) {
        
    }

    // Part (b)
    public ArrayList<Pallet> loadPallets() {
        
    }
}`
  },
  {
    id: 7,
    type: "code",
    marks: 9,
    fileName: "DebateRoster.java",
    title: "Question 7: DebateRoster and Matchup Scheduling",
    body: `<p>This question involves registering debate speakers and scheduling practice rounds while filtering out ineligible speakers.</p>
           <div class="prompt-snippet">public class Speaker
{
    private String name;
    private int experienceLevel;

    public Speaker(String n, int level)
    { /* implementation not shown */ }

    public int getExperienceLevel() { /* implementation not shown */ }
}

public class DebateMatch
{
    public DebateMatch(Speaker affirmative, Speaker negative)
    { /* implementation not shown */ }
}

public class DebateRoster
{
    private ArrayList&lt;Speaker&gt; speakers;

    /** Initializes speakers as described in part (a) */
    public DebateRoster(String[] names, int[] levels)
    { /* to be implemented in part (a) */ }

    /** Pairs eligible speakers as described in part (b) */
    public ArrayList&lt;DebateMatch&gt; scheduleDebates(int minLevel)
    { /* to be implemented in part (b) */ }
}</div>
           <p><strong>Part (a):</strong> Write the <span class="inline-code">DebateRoster</span> constructor. <em>Precondition:</em> <span class="inline-code">names.length == levels.length</span>. Initialize <span class="inline-code">speakers</span> to contain only those speakers whose experience level in <span class="inline-code">levels</span> is greater than 0, maintaining their relative order from <span class="inline-code">names</span>.</p>
           <p><strong>Part (b):</strong> Write <span class="inline-code">scheduleDebates</span>. Collect all speakers in <span class="inline-code">speakers</span> whose <span class="inline-code">getExperienceLevel()</span> is greater than or equal to <span class="inline-code">minLevel</span> (preserving their order in <span class="inline-code">speakers</span>). Pair these eligible speakers from the outside in (first eligible with last eligible, second eligible with second-to-last eligible, etc.). If there is an odd number of eligible speakers, ignore the middle eligible speaker. Do not modify <span class="inline-code">speakers</span>.</p>`,
    starterCode: `import java.util.ArrayList;

public class DebateRoster {
    private ArrayList<Speaker> speakers;

    // Part (a)
    public DebateRoster(String[] names, int[] levels) {
        
    }

    // Part (b)
    public ArrayList<DebateMatch> scheduleDebates(int minLevel) {
        
    }
}`
  },
  {
    id: 8,
    type: "code",
    marks: 9,
    fileName: "LabPartnerAssigner.java",
    title: "Question 8: LabPartnerAssigner and Section Roster",
    body: `<p>This question involves building a chemistry lab roster with assigned bench numbers and pairing students into lab partnerships.</p>
           <div class="prompt-snippet">public class LabStudent
{
    private String studentId;
    private int benchNumber;

    public LabStudent(String id, int bench)
    { /* implementation not shown */ }

    public int getBenchNumber() { /* implementation not shown */ }
}

public class LabGroup
{
    public LabGroup(LabStudent partnerA, LabStudent partnerB)
    { /* implementation not shown */ }
}

public class LabPartnerAssigner
{
    private ArrayList&lt;LabStudent&gt; roster;

    /** Initializes roster as described in part (a) */
    public LabPartnerAssigner(String[] ids)
    { /* to be implemented in part (a) */ }

    /** Creates LabGroup pairs as described in part (b) */
    public ArrayList&lt;LabGroup&gt; formGroups()
    { /* to be implemented in part (b) */ }
}</div>
           <p><strong>Part (a):</strong> Write the <span class="inline-code">LabPartnerAssigner</span> constructor. Initialize <span class="inline-code">roster</span> with a <span class="inline-code">LabStudent</span> for every ID in <span class="inline-code">ids</span>, in the same order. Assign even bench numbers starting at 2: index 0 gets bench 2, index 1 gets bench 4, index 2 gets bench 6, and so on.</p>
           <p><strong>Part (b):</strong> Write <span class="inline-code">formGroups</span>. Pair students from opposite ends of <span class="inline-code">roster</span> (index 0 with last index, index 1 with second-to-last index, etc.). If <span class="inline-code">roster.size()</span> is odd, the first student (at index 0) is ignored, and the remaining students are paired from opposite ends. Return the <span class="inline-code">ArrayList&lt;LabGroup&gt;</span> while keeping <span class="inline-code">roster</span> unchanged.</p>`,
    starterCode: `import java.util.ArrayList;

public class LabPartnerAssigner {
    private ArrayList<LabStudent> roster;

    // Part (a)
    public LabPartnerAssigner(String[] ids) {
        
    }

    // Part (b)
    public ArrayList<LabGroup> formGroups() {
        
    }
}`
  },
  {
    id: 9,
    type: "code",
    marks: 9,
    fileName: "CarPoolScheduler.java",
    title: "Question 9: CarPoolScheduler and Commuter Matching",
    body: `<p>This question involves registering commuters along a highway corridor and pairing drivers with riders based on their distance from downtown.</p>
           <div class="prompt-snippet">public class Commuter
{
    private String name;
    private int milesFromDowntown;

    public Commuter(String n, int miles)
    { /* implementation not shown */ }

    public int getMilesFromDowntown() { /* implementation not shown */ }
}

public class CarPool
{
    public CarPool(Commuter driver, Commuter rider)
    { /* implementation not shown */ }
}

public class CarPoolScheduler
{
    /** Ordered from farthest from downtown to closest to downtown */
    private ArrayList&lt;Commuter&gt; commuters;

    /** Initializes commuters as described in part (a) */
    public CarPoolScheduler(String[] names, int[] distances)
    { /* to be implemented in part (a) */ }

    /** Pairs commuters as described in part (b) */
    public ArrayList&lt;CarPool&gt; matchRides()
    { /* to be implemented in part (b) */ }
}</div>
           <p><strong>Part (a):</strong> Write the <span class="inline-code">CarPoolScheduler</span> constructor. <em>Precondition:</em> <span class="inline-code">names.length == distances.length</span>, and <span class="inline-code">distances</span> is sorted in descending order. Initialize <span class="inline-code">commuters</span> with <span class="inline-code">Commuter</span> objects in the same order as <span class="inline-code">names</span>.</p>
           <p><strong>Part (b):</strong> Write <span class="inline-code">matchRides</span>. Pair the farthest commuter (driver) with the second-farthest commuter (rider), the third-farthest with the fourth-farthest, and so on. If <span class="inline-code">commuters.size()</span> is odd, ignore the commuter at index 0 (the farthest commuter) and pair the remaining commuters consecutively (index 1 with index 2, index 3 with index 4, etc.). Return the new <span class="inline-code">ArrayList&lt;CarPool&gt;</span> without modifying <span class="inline-code">commuters</span>.</p>`,
    starterCode: `import java.util.ArrayList;

public class CarPoolScheduler {
    private ArrayList<Commuter> commuters;

    // Part (a)
    public CarPoolScheduler(String[] names, int[] distances) {
        
    }

    // Part (b)
    public ArrayList<CarPool> matchRides() {
        
    }
}`
  },
  {
    id: 10,
    type: "code",
    marks: 9,
    fileName: "ArtGallery.java",
    title: "Question 10: ArtGallery and Exhibition Pairing",
    body: `<p>This question involves cataloging artwork submissions and pairing pieces together for display walls in an exhibition.</p>
           <div class="prompt-snippet">public class Artwork
{
    private String title;
    private int catalogNumber;

    public Artwork(String t, int catNum)
    { /* implementation not shown */ }

    public int getCatalogNumber() { /* implementation not shown */ }
}

public class WallDisplay
{
    public WallDisplay(Artwork leftPiece, Artwork rightPiece)
    { /* implementation not shown */ }
}

public class ArtGallery
{
    private ArrayList&lt;Artwork&gt; collection;

    /** Initializes collection as described in part (a) */
    public ArtGallery(ArrayList&lt;String&gt; titles, int firstCatalogNum)
    { /* to be implemented in part (a) */ }

    /** Pairs artworks for wall displays as described in part (b) */
    public ArrayList&lt;WallDisplay&gt; arrangeWalls()
    { /* to be implemented in part (b) */ }
}</div>
           <p><strong>Part (a):</strong> Write the <span class="inline-code">ArtGallery</span> constructor. Initialize <span class="inline-code">collection</span> from <span class="inline-code">titles</span>. Assign catalog numbers sequentially starting at <span class="inline-code">firstCatalogNum</span>, skipping any multiple of 10 (for example, if <span class="inline-code">firstCatalogNum</span> is 8, the assigned catalog numbers are 8, 9, 11, 12, ...). Preserve the order of <span class="inline-code">titles</span>.</p>
           <p><strong>Part (b):</strong> Write <span class="inline-code">arrangeWalls</span>. Pair the first artwork in <span class="inline-code">collection</span> with the last artwork, the second with the second-to-last, and so on. If <span class="inline-code">collection.size()</span> is odd, ignore the middle artwork (at index <span class="inline-code">collection.size() / 2</span>) and pair all other artworks. Return the new <span class="inline-code">ArrayList&lt;WallDisplay&gt;</span> without modifying <span class="inline-code">collection</span>.</p>`,
    starterCode: `import java.util.ArrayList;

public class ArtGallery {
    private ArrayList<Artwork> collection;

    // Part (a)
    public ArtGallery(ArrayList<String> titles, int firstCatalogNum) {
        
    }

    // Part (b)
    public ArrayList<WallDisplay> arrangeWalls() {
        
    }
}`
  }
];
