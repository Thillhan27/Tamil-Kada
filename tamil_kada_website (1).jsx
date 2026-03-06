import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Ticket, Home, PlusCircle, Search, User } from "lucide-react";

export default function TamilKada() {
  const [page, setPage] = useState("home");
  const [tickets, setTickets] = useState([]);
  const [search, setSearch] = useState("");
  const [user, setUser] = useState(null);

  const [loginForm, setLoginForm] = useState({ name: "", email: "" });

  const [form, setForm] = useState({
    title: "",
    location: "",
    price: "",
    contact: "",
    description: "",
    image: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLoginChange = (e) => {
    setLoginForm({ ...loginForm, [e.target.name]: e.target.value });
  };

  const login = () => {
    if (!loginForm.name || !loginForm.email) return;
    setUser(loginForm);
    setPage("home");
  };

  const addTicket = () => {
    if (!form.title || !form.price) return;

    const newTicket = {
      ...form,
      seller: user?.name || "Anonymous",
      id: Date.now()
    };

    setTickets([...tickets, newTicket]);

    setForm({
      title: "",
      location: "",
      price: "",
      contact: "",
      description: "",
      image: ""
    });

    setPage("market");
  };

  const Navbar = () => (
    <div className="flex justify-between items-center mb-8">
      <h1 className="text-3xl font-bold">Tamil Kada</h1>

      <div className="flex gap-3 items-center">
        <Button variant="outline" onClick={() => setPage("home")}>
          <Home className="mr-2" size={16} /> Home
        </Button>

        <Button variant="outline" onClick={() => setPage("market")}>
          <Ticket className="mr-2" size={16} /> Tickets
        </Button>

        <Button onClick={() => setPage("sell")}>
          <PlusCircle className="mr-2" size={16} /> Sell
        </Button>

        {!user ? (
          <Button variant="outline" onClick={() => setPage("login")}>
            <User className="mr-2" size={16} /> Login
          </Button>
        ) : (
          <span className="text-sm text-gray-600">Hi {user.name}</span>
        )}
      </div>
    </div>
  );

  const HomePage = () => (
    <div className="relative rounded-2xl overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1604608672516-3ec2d4c0dcb3?q=80&w=2070&auto=format&fit=crop)"
        }}
      />

      <div className="absolute inset-0 bg-black/60" />

      <div className="relative text-center py-32 px-6 text-white">
        <h2 className="text-5xl font-bold mb-6">Welcome to Tamil Kada</h2>

        <p className="text-lg max-w-2xl mx-auto mb-10">
          The marketplace for buying and selling Tamil event tickets — concerts,
          cultural shows, comedy nights, and community events.
        </p>

        <div className="flex justify-center gap-4">
          <Button size="lg" onClick={() => setPage("market")}>
            Browse Tickets
          </Button>

          <Button size="lg" variant="outline" onClick={() => setPage("sell")}>
            Sell a Ticket
          </Button>
        </div>
      </div>
    </div>
  );

  const LoginPage = () => (
    <Card className="max-w-md mx-auto">
      <CardContent className="p-6 space-y-4">
        <h2 className="text-xl font-semibold">Login</h2>

        <Input
          name="name"
          placeholder="Your Name"
          value={loginForm.name}
          onChange={handleLoginChange}
        />

        <Input
          name="email"
          placeholder="Email"
          value={loginForm.email}
          onChange={handleLoginChange}
        />

        <Button className="w-full" onClick={login}>
          Login
        </Button>
      </CardContent>
    </Card>
  );

  const SellPage = () => (
    <Card className="mb-8 max-w-2xl mx-auto">
      <CardContent className="p-6 space-y-4">
        <h2 className="text-xl font-semibold">Sell Your Ticket</h2>

        <Input
          name="title"
          placeholder="Event Name"
          value={form.title}
          onChange={handleChange}
        />

        <Input
          name="location"
          placeholder="Event Location"
          value={form.location}
          onChange={handleChange}
        />

        <Input
          name="price"
          placeholder="Price (£)"
          value={form.price}
          onChange={handleChange}
        />

        <Input
          name="image"
          placeholder="Image URL (event poster)"
          value={form.image}
          onChange={handleChange}
        />

        <Input
          name="contact"
          placeholder="Contact Info"
          value={form.contact}
          onChange={handleChange}
        />

        <Textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />

        <Button onClick={addTicket} className="w-full">
          Post Ticket
        </Button>
      </CardContent>
    </Card>
  );

  const filteredTickets = tickets.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  const MarketPage = () => (
    <div>
      <div className="flex mb-6 max-w-md">
        <Input
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Button className="ml-2">
          <Search size={16} />
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {filteredTickets.length === 0 && (
          <p className="text-gray-500">No tickets found.</p>
        )}

        {filteredTickets.map((ticket) => (
          <Card key={ticket.id} className="shadow-lg overflow-hidden">
            {ticket.image && (
              <img
                src={ticket.image}
                alt={ticket.title}
                className="w-full h-40 object-cover"
              />
            )}

            <CardContent className="p-4 space-y-2">
              <div className="flex items-center gap-2">
                <Ticket size={20} />
                <h3 className="font-bold">{ticket.title}</h3>
              </div>

              <p className="text-sm text-gray-600">{ticket.location}</p>

              <p className="font-semibold">£{ticket.price}</p>

              <p className="text-sm">{ticket.description}</p>

              <p className="text-xs text-gray-500">Seller: {ticket.seller}</p>

              <p className="text-xs text-gray-500">Contact: {ticket.contact}</p>

              <Button className="w-full">Buy / Contact</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <Navbar />

      {page === "home" && <HomePage />}

      {page === "login" && <LoginPage />}

      {page === "sell" && <SellPage />}

      {page === "market" && <MarketPage />}
    </div>
  );
}
