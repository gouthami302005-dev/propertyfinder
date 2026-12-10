import { useMemo, useState } from 'react'
import { Link, useRouter } from '../router'
import { useAuth } from '../context/AuthContext'
import { useProperties } from '../context/PropertyContext'
import { useFavorites } from '../context/FavoritesContext'
import { formatDate, formatPrice, initials } from '../utils/format'
import {
  BuildingIcon,
  EyeIcon,
  HomeIcon,
  PlusIcon,
  ShieldIcon,
  TrashIcon,
  TrendingUpIcon,
  UsersIcon,
} from '../components/Icons'

export default function Admin() {
  const { user, users, updateUser, deleteUser } = useAuth()
  const { properties, deleteProperty } = useProperties()
  const { removeFavorite } = useFavorites()
  const { navigate, query } = useRouter()
  const [userQuery, setUserQuery] = useState('')
  const [propertyQuery, setPropertyQuery] = useState('')

  const tab = query.tab === 'properties' ? 'properties' : 'users'

  const stats = useMemo(() => {
    const sale = properties.filter((property) => property.purpose === 'sale').length
    const rent = properties.filter((property) => property.purpose === 'rent').length
    const admins = users.filter((item) => item.role === 'admin').length
    return { sale, rent, admins }
  }, [properties, users])

  const filteredUsers = useMemo(() => {
    const term = userQuery.trim().toLowerCase()
    if (!term) return users
    return users.filter((item) => `${item.name} ${item.email}`.toLowerCase().includes(term))
  }, [users, userQuery])

  const filteredProperties = useMemo(() => {
    const term = propertyQuery.trim().toLowerCase()
    if (!term) return properties
    return properties.filter((property) =>
      `${property.title} ${property.city} ${property.area} ${property.ownerName} ${property.type}`
        .toLowerCase()
        .includes(term),
    )
  }, [properties, propertyQuery])

  if (!user) return null

  const handleToggleRole = (account) => {
    const nextRole = account.role === 'admin' ? 'user' : 'admin'
    const label = nextRole === 'admin' ? 'make this user an admin' : 'remove admin access'
    if (window.confirm(`Are you sure you want to ${label}?`)) {
      updateUser(account.id, { role: nextRole })
    }
  }

  const handleDeleteUser = (account) => {
    if (window.confirm(`Delete the account for ${account.name}? Their listings will remain.`)) {
      deleteUser(account.id)
    }
  }

  const handleDeleteProperty = (property) => {
    if (window.confirm(`Delete “${property.title}”? This removes it from public search.`)) {
      deleteProperty(property.id)
      removeFavorite(property.id)
    }
  }

  return (
    <>
      <div className="page-head admin-head">
        <div className="container">
          <div className="page-head-row">
            <div>
              <span className="eyebrow">Admin console</span>
              <h1 className="page-title">Platform overview</h1>
              <p className="page-sub">
                Manage accounts and property listings across the Haven marketplace.
              </p>
            </div>
            <span className="admin-badge"><ShieldIcon size={15} /> Admin access</span>
          </div>
        </div>
      </div>

      <div className="container dashboard-body">
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-icon"><BuildingIcon size={20} /></span>
            <span className="stat-label">Total properties</span>
            <strong className="stat-value">{properties.length}</strong>
            <span className="stat-foot">Across all accounts</span>
          </div>
          <div className="stat-card">
            <span className="stat-icon"><TrendingUpIcon size={20} /></span>
            <span className="stat-label">For sale</span>
            <strong className="stat-value">{stats.sale}</strong>
            <span className="stat-foot">{stats.rent} listed for rent</span>
          </div>
          <div className="stat-card">
            <span className="stat-icon"><UsersIcon size={20} /></span>
            <span className="stat-label">Registered users</span>
            <strong className="stat-value">{users.length}</strong>
            <span className="stat-foot">{stats.admins} with admin access</span>
          </div>
          <div className="stat-card">
            <span className="stat-icon"><HomeIcon size={20} /></span>
            <span className="stat-label">Active listings</span>
            <strong className="stat-value">{properties.length}</strong>
            <span className="stat-foot">All listings are published</span>
          </div>
        </div>

        <div className="tabs" role="tablist" aria-label="Admin sections">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'users'}
            className={`tab ${tab === 'users' ? 'active' : ''}`}
            onClick={() => navigate('/admin')}
          >
            Users <span className="tab-count">{users.length}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'properties'}
            className={`tab ${tab === 'properties' ? 'active' : ''}`}
            onClick={() => navigate('/admin?tab=properties')}
          >
            Properties <span className="tab-count">{properties.length}</span>
          </button>
        </div>

        {tab === 'users' ? (
          <div className="admin-panel">
            <div className="admin-toolbar">
              <div>
                <h2>User accounts</h2>
                <p>Change roles or remove accounts. Your own account is protected.</p>
              </div>
              <label className="admin-search">
                <UsersIcon size={16} />
                <input
                  type="search"
                  value={userQuery}
                  onChange={(event) => setUserQuery(event.target.value)}
                  placeholder="Search name or email"
                  aria-label="Search users"
                />
              </label>
            </div>

            <div className="table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Role</th>
                    <th>Joined</th>
                    <th className="align-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((account) => {
                    const isSelf = account.id === user.id
                    return (
                      <tr key={account.id}>
                        <td>
                          <div className="table-user">
                            <span className={`avatar ${account.role === 'admin' ? 'avatar-admin' : ''}`}>
                              {initials(account.name)}
                            </span>
                            <div>
                              <strong>
                                {account.name}
                                {isSelf && <span className="you-badge">You</span>}
                              </strong>
                              <span>{account.email}</span>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className={`role-badge role-${account.role}`}>
                            {account.role === 'admin' ? 'Admin' : 'Member'}
                          </span>
                        </td>
                        <td className="muted-cell">{formatDate(account.joined)}</td>
                        <td>
                          <div className="row-actions">
                            {isSelf ? (
                              <span className="table-note">Current session</span>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  className="btn btn-outline btn-xs"
                                  onClick={() => handleToggleRole(account)}
                                >
                                  {account.role === 'admin' ? 'Make member' : 'Make admin'}
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-danger-ghost btn-xs"
                                  onClick={() => handleDeleteUser(account)}
                                  aria-label={`Delete ${account.name}`}
                                >
                                  <TrashIcon size={14} /> Delete
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {filteredUsers.length === 0 && (
              <p className="table-empty">No users match “{userQuery}”.</p>
            )}
          </div>
        ) : (
          <div className="admin-panel">
            <div className="admin-toolbar">
              <div>
                <h2>Property listings</h2>
                <p>Review, open or remove any listing on the platform.</p>
              </div>
              <div className="admin-toolbar-actions">
                <label className="admin-search">
                  <BuildingIcon size={16} />
                  <input
                    type="search"
                    value={propertyQuery}
                    onChange={(event) => setPropertyQuery(event.target.value)}
                    placeholder="Search title, city or owner"
                    aria-label="Search properties"
                  />
                </label>
                <Link to="/add-property" className="btn btn-primary btn-sm">
                  <PlusIcon size={15} /> Add listing
                </Link>
              </div>
            </div>

            <div className="table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Property</th>
                    <th>Type</th>
                    <th>Price</th>
                    <th>Owner</th>
                    <th>Listed</th>
                    <th className="align-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProperties.map((property) => (
                    <tr key={property.id}>
                      <td>
                        <div className="table-property">
                          <img src={property.images?.[0]} alt="" loading="lazy" />
                          <div>
                            <strong>{property.title}</strong>
                            <span>{property.area ? `${property.area}, ` : ''}{property.city}, {property.state}</span>
                          </div>
                          <span className={`badge badge-${property.purpose} table-purpose`}>
                            {property.purpose === 'rent' ? 'Rent' : 'Sale'}
                          </span>
                        </div>
                      </td>
                      <td className="muted-cell">{property.type}</td>
                      <td className="table-price">{formatPrice(property.price, property.purpose)}</td>
                      <td className="muted-cell">{property.ownerName}</td>
                      <td className="muted-cell">{formatDate(property.listedAt)}</td>
                      <td>
                        <div className="row-actions">
                          <Link to={`/property/${property.id}`} className="btn btn-outline btn-xs">
                            <EyeIcon size={14} /> View
                          </Link>
                          <button
                            type="button"
                            className="btn btn-danger-ghost btn-xs"
                            onClick={() => handleDeleteProperty(property)}
                            aria-label={`Delete ${property.title}`}
                          >
                            <TrashIcon size={14} /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredProperties.length === 0 && (
              <p className="table-empty">No properties match “{propertyQuery}”.</p>
            )}
          </div>
        )}
      </div>
    </>
  )
}
