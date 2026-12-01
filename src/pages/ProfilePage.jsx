import MenuList from '../components/organisms/MenuList/MenuList';
import Button from '../components/atoms/Button/Button';
import './ProfilePage.css';

export default function ProfilePage() {
  return (
    <div className="profile-page">
      {/* Aquí irán ProfileHeader y AccountSettingCard */}
      <MenuList />
      <div className="profile-page__logout">
        <Button>Logout</Button>
      </div>
    </div>
  );
}
