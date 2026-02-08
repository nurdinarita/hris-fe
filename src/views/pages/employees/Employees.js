import React, { useState } from 'react';
import {
  Card,
  CardBody,
  Table,
  Input,
  Button,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Form,
  Label,
  Pagination,
  PaginationItem,
  PaginationLink,
  Row,
  Col,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane,
} from 'reactstrap';
import './Employees.scss';

const Employees = () => {
  // 1. States - SEARCH TERM HARUS DI ATAS agar tidak error 'used before defined'
  const [searchTerm, setSearchTerm] = useState('');
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: 'Budi S',
      role: 'Senior Software Engineer',
      dept: 'IT Department',
      location: 'Jakarta',
      status: 'Active',
      returnDate: null,
    },
    {
      id: 2,
      name: 'Siti H',
      role: 'HR Manager',
      dept: 'HR Department',
      location: 'Surabaya',
      status: 'On Leave',
      returnDate: '12 Feb 2026',
    },
    {
      id: 3,
      name: 'Maya R',
      role: 'Marketing Director',
      dept: 'Marketing',
      location: 'Bandung',
      status: 'Active',
      returnDate: null,
    },
    {
      id: 4,
      name: 'Andi W',
      role: 'UI/UX Designer',
      dept: 'Creative',
      location: 'Jakarta',
      status: 'Active',
      returnDate: null,
      attendanceToday: 'Alpha',
    },
  ]);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [activeTab, setActiveTab] = useState('1');
  const [selectedIds, setSelectedIds] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filter Logic
  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.role.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // Logic Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredEmployees.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);

  // 2. Handlers
  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
    setActiveTab('1');
  };

  const toggleTab = (tab) => {
    if (activeTab !== tab) setActiveTab(tab);
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedIds(currentItems.map((emp) => emp.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectOne = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleExport = () => {
    const dataToExport = employees.filter((emp) => selectedIds.includes(emp.id));
    console.log('Exporting Data:', dataToExport.length > 0 ? dataToExport : employees);
    alert('Data diekspor ke konsol');
  };

  const handleDeleteBulk = () => {
    if (window.confirm(`Hapus ${selectedIds.length} data terpilih?`)) {
      setEmployees(employees.filter((emp) => !selectedIds.includes(emp.id)));
      setSelectedIds([]);
    }
  };

  const handleDeleteOne = (id) => {
    if (window.confirm('Hapus data karyawan ini secara permanen?')) {
      setEmployees(employees.filter((emp) => emp.id !== id));
    }
  };

  return (
    <div className="employees-wrapper p-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold m-0">Employee Directory</h4>
        <Button color="primary" className="btn-add" onClick={toggleModal}>
          <i className="bi bi-plus-lg me-2"></i>Add New Employee
        </Button>
      </div>

      <Card className="border-0 shadow-sm custom-card">
        <CardBody className="p-0">
          <div className="p-3 d-flex flex-wrap gap-2 border-bottom align-items-center bg-light-soft">
            <Input
              type="text"
              placeholder="Search by name or role..."
              className="search-input me-md-auto"
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />

            {selectedIds.length > 0 && (
              <Button color="danger" outline onClick={handleDeleteBulk}>
                <i className="bi bi-trash me-1"></i> Delete ({selectedIds.length})
              </Button>
            )}

            <UncontrolledDropdown>
              <DropdownToggle color="light" className="btn-filter border">
                <i className="bi bi-funnel me-1"></i> Filter
              </DropdownToggle>
              <DropdownMenu>
                <DropdownItem header>Filter by Dept</DropdownItem>
                <DropdownItem>IT Department</DropdownItem>
                <DropdownItem>HR Department</DropdownItem>
              </DropdownMenu>
            </UncontrolledDropdown>

            <Button color="light" className="btn-filter border" onClick={handleExport}>
              <i className="bi bi-download me-1"></i> Export{' '}
              {selectedIds.length > 0 && `(${selectedIds.length})`}
            </Button>
          </div>

          <div className="table-responsive">
            <Table hover className="align-middle mb-0 custom-table">
              <thead>
                <tr>
                  <th className="ps-4" width="50">
                    <Input
                      type="checkbox"
                      onChange={handleSelectAll}
                      checked={selectedIds.length > 0 && selectedIds.length === currentItems.length}
                    />
                  </th>
                  <th>Employee</th>
                  <th>Job Title</th>
                  <th>Department</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th className="text-end pe-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.map((emp) => (
                  <tr
                    key={emp.id}
                    className={selectedIds.includes(emp.id) ? 'table-active-row' : ''}
                  >
                    <td className="ps-4">
                      <Input
                        type="checkbox"
                        checked={selectedIds.includes(emp.id)}
                        onChange={() => handleSelectOne(emp.id)}
                      />
                    </td>
                    <td>
                      <div className="d-flex align-items-center">
                        <div className="avatar-initials me-3">
                          {emp.name
                            .split(' ')
                            .map((n) => n[0])
                            .join('')}
                        </div>
                        <div>
                          <div className="fw-bold text-dark">{emp.name}</div>
                          <small className="text-muted">EMP-{emp.id}0293</small>
                        </div>
                      </div>
                    </td>
                    <td>{emp.role}</td>
                    <td>{emp.dept}</td>
                    <td>{emp.location}</td>
                    <td>
                      <div className="d-flex flex-column">
                        <span
                          className={`status-badge ${emp.status.toLowerCase().replace(' ', '-')}`}
                        >
                          {emp.status}
                        </span>
                        {emp.status === 'On Leave' && emp.returnDate && (
                          <small className="text-muted mt-1" style={{ fontSize: '10px' }}>
                            <i className="bi bi-calendar-event me-1"></i>
                            Back on {emp.returnDate}
                          </small>
                        )}
                        {emp.status === 'Active' && emp.attendanceToday === 'Alpha' && (
                          <small className="text-danger mt-1 fw-bold" style={{ fontSize: '10px' }}>
                            <i className="bi bi-exclamation-circle me-1"></i>
                            Absent Today (Alpha)
                          </small>
                        )}
                      </div>
                    </td>
                    <td className="text-end pe-4">
                      <UncontrolledDropdown>
                        <DropdownToggle tag="span" className="btn-action cursor-pointer">
                          <i className="bi bi-three-dots-vertical"></i>
                        </DropdownToggle>
                        <DropdownMenu end>
                          <DropdownItem>View Details</DropdownItem>
                          <DropdownItem>Edit Profile</DropdownItem>
                          <DropdownItem divider />
                          <DropdownItem
                            className="text-danger"
                            onClick={() => handleDeleteOne(emp.id)}
                          >
                            Delete
                          </DropdownItem>
                        </DropdownMenu>
                      </UncontrolledDropdown>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>

          <div className="d-flex justify-content-between align-items-center p-3 border-top">
            <div className="text-muted small">
              Showing {filteredEmployees.length > 0 ? indexOfFirstItem + 1 : 0} to{' '}
              {Math.min(indexOfLastItem, filteredEmployees.length)} of {filteredEmployees.length}{' '}
              entries
            </div>
            <Pagination aria-label="Page navigation" size="sm" className="mb-0">
              <PaginationItem disabled={currentPage <= 1}>
                <PaginationLink previous onClick={() => setCurrentPage(currentPage - 1)} />
              </PaginationItem>
              {[...Array(totalPages)].map((_, i) => (
                <PaginationItem active={i + 1 === currentPage} key={`page-${i + 1}`}>
                  <PaginationLink onClick={() => setCurrentPage(i + 1)}>{i + 1}</PaginationLink>
                </PaginationItem>
              ))}
              <PaginationItem disabled={currentPage >= totalPages}>
                <PaginationLink next onClick={() => setCurrentPage(currentPage + 1)} />
              </PaginationItem>
            </Pagination>
          </div>
        </CardBody>
      </Card>

      <Modal
        isOpen={isModalOpen}
        toggle={toggleModal}
        size="lg"
        centered
        className="custom-modal"
        backdrop="static"
        keyboard={false}
      >
        <ModalHeader toggle={toggleModal} className="border-bottom-0 pb-0">
          <h5 className="fw-bold">Add New Employee</h5>
        </ModalHeader>
        <ModalBody>
          <Nav tabs className="border-bottom mb-4">
            <NavItem>
              <NavLink
                className={activeTab === '1' ? 'active' : ''}
                onClick={() => toggleTab('1')}
                style={{ cursor: 'pointer' }}
              >
                1. Personal Info
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink
                className={activeTab === '2' ? 'active' : ''}
                onClick={() => toggleTab('2')}
                style={{ cursor: 'pointer' }}
              >
                2. Employment
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink
                className={activeTab === '3' ? 'active' : ''}
                onClick={() => toggleTab('3')}
                style={{ cursor: 'pointer' }}
              >
                3. Payroll
              </NavLink>
            </NavItem>
          </Nav>

          <Form>
            <TabContent activeTab={activeTab}>
              <TabPane tabId="1">
                <Row>
                  <Col md={12} className="mb-3">
                    <Label className="small fw-bold">
                      Full Name <span className="text-danger">*</span>
                    </Label>
                    <Input type="text" placeholder="e.g. John Doe" />
                  </Col>
                  <Col md={6} className="mb-3">
                    <Label className="small fw-bold">
                      Email <span className="text-danger">*</span>
                    </Label>
                    <Input type="email" placeholder="john@company.com" />
                  </Col>
                  <Col md={6} className="mb-3">
                    <Label className="small fw-bold">Phone</Label>
                    <Input type="text" placeholder="0812xxxx" />
                  </Col>
                </Row>
              </TabPane>
              <TabPane tabId="2">
                <Row>
                  <Col md={6} className="mb-3">
                    <Label className="small fw-bold">
                      NIK <span className="text-danger">*</span>
                    </Label>
                    <Input type="text" placeholder="EMP001" />
                  </Col>
                  <Col md={6} className="mb-3">
                    <Label className="small fw-bold">Join Date</Label>
                    <Input type="date" />
                  </Col>
                  <Col md={6} className="mb-3">
                    <Label className="small fw-bold">Department</Label>
                    <Input type="select">
                      <option>IT Department</option>
                      <option>HR Department</option>
                      <option>Marketing</option>
                    </Input>
                  </Col>
                </Row>
              </TabPane>
              <TabPane tabId="3">
                <Row>
                  <Col md={12} className="mb-3">
                    <Label className="small fw-bold">Basic Salary (IDR)</Label>
                    <Input type="number" placeholder="0" />
                  </Col>
                </Row>
              </TabPane>
            </TabContent>
          </Form>
        </ModalBody>
        <ModalFooter className="border-top-0">
          <Button color="light" onClick={toggleModal}>
            Cancel
          </Button>
          {activeTab !== '3' ? (
            <Button
              color="primary"
              onClick={() => toggleTab((parseInt(activeTab, 10) + 1).toString())}
            >
              Next Step <i className="bi bi-arrow-right ms-1"></i>
            </Button>
          ) : (
            <Button color="success" onClick={toggleModal}>
              Save Employee
            </Button>
          )}
        </ModalFooter>
      </Modal>
    </div>
  );
};

export default Employees;
