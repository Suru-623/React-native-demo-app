const [loading, setLoading] = useState(false);

<Pressable
  disabled={loading}
  onPress={handleSubmit}
  style={({ pressed }) => ({
    backgroundColor: loading ? "#999" : pressed ? "#1D4ED8" : "#2563EB",
    padding: 15,
    borderRadius: 8,
    opacity: pressed && !loading ? 0.8 : 1,
  })}
>
  <Text style={{ color: "white", textAlign: "center" }}>
    {loading ? "Submitting..." : "Submit"}
  </Text>
</Pressable>;
