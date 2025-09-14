const API_URL = 'http://localhost:3002/api/meetings';

document.addEventListener('DOMContentLoaded', () => {
  loadMeetings();
  
  const form = document.getElementById('meeting-form');
  form.addEventListener('submit', addMeeting);
  
  const editForm = document.getElementById('edit-form');
  editForm.addEventListener('submit', updateMeeting);
});

async function loadMeetings() {
  try {
    const response = await fetch(API_URL);
    const meetings = await response.json();
    displayMeetings(meetings);
  } catch (error) {
    console.error('Error loading meetings:', error);
  }
}

function displayMeetings(meetings) {
  const container = document.getElementById('meetings-list');
  container.innerHTML = '';
  
  meetings.forEach(meeting => {
    const meetingDiv = document.createElement('div');
    meetingDiv.className = 'meeting-item';
    meetingDiv.innerHTML = `
      <h3>${meeting.title}</h3>
      <p><strong>Date:</strong> ${meeting.date}</p>
      <p><strong>Time:</strong> ${meeting.time}</p>
      <p><strong>Place:</strong> ${meeting.place}</p>
      <p><strong>Description:</strong> ${meeting.description || 'N/A'}</p>
      <button class="edit-btn" onclick="editMeeting(${meeting.id})">Edit</button>
      <button class="delete-btn" onclick="deleteMeeting(${meeting.id})">Delete</button>
    `;
    container.appendChild(meetingDiv);
  });
}

async function addMeeting(event) {
  event.preventDefault();
  
  const title = document.getElementById('title').value;
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;
  const place = document.getElementById('place').value;
  const description = document.getElementById('description').value;
  
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ title, date, time, place, description })
    });
    
    if (response.ok) {
      document.getElementById('meeting-form').reset();
      loadMeetings();
    } else {
      console.error('Error adding meeting');
    }
  } catch (error) {
    console.error('Error adding meeting:', error);
  }
}

async function deleteMeeting(id) {
  if (confirm('Are you sure you want to delete this meeting?')) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        loadMeetings();
      } else {
        console.error('Error deleting meeting');
      }
    } catch (error) {
      console.error('Error deleting meeting:', error);
    }
  }
}

async function editMeeting(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`);
    const meeting = await response.json();
    
    // Populate edit form
    document.getElementById('edit-id').value = meeting.id;
    document.getElementById('edit-title').value = meeting.title;
    document.getElementById('edit-date').value = meeting.date;
    document.getElementById('edit-time').value = meeting.time;
    document.getElementById('edit-place').value = meeting.place;
    document.getElementById('edit-description').value = meeting.description || '';
    
    // Show edit form
    document.getElementById('edit-form-container').style.display = 'block';
  } catch (error) {
    console.error('Error loading meeting for edit:', error);
  }
}

async function updateMeeting(event) {
  event.preventDefault();
  
  const id = document.getElementById('edit-id').value;
  const title = document.getElementById('edit-title').value;
  const date = document.getElementById('edit-date').value;
  const time = document.getElementById('edit-time').value;
  const place = document.getElementById('edit-place').value;
  const description = document.getElementById('edit-description').value;
  
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ title, date, time, place, description })
    });
    
    if (response.ok) {
      document.getElementById('edit-form').reset();
      document.getElementById('edit-form-container').style.display = 'none';
      loadMeetings();
    } else {
      console.error('Error updating meeting');
    }
  } catch (error) {
    console.error('Error updating meeting:', error);
  }
}

function cancelEdit() {
  document.getElementById('edit-form').reset();
  document.getElementById('edit-form-container').style.display = 'none';
}
