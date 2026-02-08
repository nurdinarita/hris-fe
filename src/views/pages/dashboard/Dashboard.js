import React from 'react';
import { Row, Col, Card, CardBody, Progress, Button } from 'reactstrap';
import './Dashboard.scss';

const Dashboard = () => {
  // Data Dummy untuk Dashboard
  const stats = [
    {
      title: 'Total Employees',
      count: '124',
      icon: 'bi-people',
      color: 'primary',
      trend: '+2 this month',
    },
    {
      title: 'Present Today',
      count: '118',
      icon: 'bi-person-check',
      color: 'success',
      trend: '95% Attendance',
    },
    {
      title: 'On Leave',
      count: '4',
      icon: 'bi-calendar-x',
      color: 'warning',
      trend: '2 Pending approval',
    },
    {
      title: 'Late Arrival',
      count: '2',
      icon: 'bi-clock-history',
      color: 'danger',
      trend: '-1 from yesterday',
    },
  ];

  const upcomingLeaves = [
    { name: 'Siti H', dept: 'HR', date: '12 Feb - 15 Feb', status: 'Approved' },
    { name: 'Budi S', dept: 'IT', date: '18 Feb - 19 Feb', status: 'Pending' },
  ];

  return (
    <div className="dashboard-wrapper p-4">
      <h4 className="fw-bold mb-4">Dashboard</h4>

      {/* 4 Stat Cards */}
      <Row className="mb-4">
        {stats.map((stat) => (
          <Col md={3}>
            <Card className="border-0 shadow-sm stat-card">
              <CardBody>
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <p className="text-muted small fw-bold mb-1">{stat.title}</p>
                    <h3 className="fw-bold mb-0">{stat.count}</h3>
                  </div>
                  <div className={`icon-box bg-${stat.color}-soft text-${stat.color}`}>
                    <i className={`bi ${stat.icon}`}></i>
                  </div>
                </div>
                <div className="mt-3">
                  <small className="text-muted">{stat.trend}</small>
                </div>
              </CardBody>
            </Card>
          </Col>
        ))}
      </Row>

      <Row>
        {/* Progress Kehadiran Per Departemen */}
        <Col md={8}>
          <Card className="border-0 shadow-sm mb-4">
            <CardBody>
              <h6 className="fw-bold mb-4">Attendance by Department</h6>
              <div className="mb-4">
                <div className="d-flex justify-content-between mb-2">
                  <span className="small">IT Department</span>
                  <span className="small fw-bold">98%</span>
                </div>
                <Progress value="98" color="primary" style={{ height: '8px' }} />
              </div>
              <div className="mb-4">
                <div className="d-flex justify-content-between mb-2">
                  <span className="small">HR Department</span>
                  <span className="small fw-bold">90%</span>
                </div>
                <Progress value="90" color="success" style={{ height: '8px' }} />
              </div>
              <div className="mb-2">
                <div className="d-flex justify-content-between mb-2">
                  <span className="small">Marketing</span>
                  <span className="small fw-bold">75%</span>
                </div>
                <Progress value="75" color="warning" style={{ height: '8px' }} />
              </div>
            </CardBody>
          </Card>
        </Col>

        {/* Upcoming Leaves */}
        <Col md={4}>
          <Card className="border-0 shadow-sm h-100">
            <CardBody>
              <h6 className="fw-bold mb-4">Upcoming Leaves</h6>
              <div className="leave-list">
                {upcomingLeaves.map((leave) => (
                  <div className="d-flex align-items-center mb-3 p-2 border-bottom-light">
                    <div className="avatar-sm me-3 bg-light text-primary fw-bold">
                      {leave.name[0]}
                    </div>
                    <div className="flex-grow-1">
                      <div className="small fw-bold">{leave.name}</div>
                      <div className="text-muted" style={{ fontSize: '11px' }}>
                        {leave.date}
                      </div>
                    </div>
                    <span
                      className={`badge-dot ${
                        leave.status === 'Approved' ? 'bg-success' : 'bg-warning'
                      }`}
                    ></span>
                  </div>
                ))}
              </div>
              <Button color="link" className="w-100 text-decoration-none small mt-2">
                View All Schedule
              </Button>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
