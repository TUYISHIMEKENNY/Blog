import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface OfficeLocationProps {
  className?: string;
}

const OfficeLocation: React.FC<OfficeLocationProps> = ({ className = '' }) => {
  const officeDetails = {
    address: '123 Financial District, Victoria Island',
    city: 'Lagos, Nigeria',
    phone: '+234 800 123 4567',
    email: 'hello@moneywayafrica.com',
    hours: {
      weekdays: 'Monday - Friday: 9:00 AM - 6:00 PM WAT',
      saturday: 'Saturday: 10:00 AM - 2:00 PM WAT',
      sunday: 'Sunday: Closed'
    },
    coordinates: {
      lat: 6.4281,
      lng: 3.4219
    }
  };

  return (
    <section className={`py-16 lg:py-20 bg-surface ${className}`}>
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Visit Our Office
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Located in the heart of Lagos, we welcome visitors by appointment
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-card border border-border rounded-xl p-8 space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-6">
                Office Information
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name="MapPinIcon" size={20} className="text-primary" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground mb-1">Address</div>
                    <div className="text-sm text-text-secondary">
                      {officeDetails.address}<br />
                      {officeDetails.city}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name="PhoneIcon" size={20} className="text-primary" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground mb-1">Phone</div>
                    <a
                      href={`tel:${officeDetails.phone}`}
                      className="text-sm text-primary hover:underline"
                    >
                      {officeDetails.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name="EnvelopeIcon" size={20} className="text-primary" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground mb-1">Email</div>
                    <a
                      href={`mailto:${officeDetails.email}`}
                      className="text-sm text-primary hover:underline"
                    >
                      {officeDetails.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name="ClockIcon" size={20} className="text-primary" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground mb-2">Office Hours</div>
                    <div className="text-sm text-text-secondary space-y-1">
                      <div>{officeDetails.hours.weekdays}</div>
                      <div>{officeDetails.hours.saturday}</div>
                      <div>{officeDetails.hours.sunday}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-border">
              <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 flex items-start gap-3">
                <Icon name="InformationCircleIcon" size={20} className="text-accent flex-shrink-0 mt-0.5" />
                <div className="text-sm text-text-secondary">
                  <span className="font-medium text-foreground">Appointment Required:</span> Please schedule a visit in advance by calling or emailing us. Walk-ins are welcome during office hours, but appointments ensure we can give you our full attention.
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="w-full h-full min-h-[400px] lg:min-h-full">
              <iframe
                width="100%"
                height="100%"
                loading="lazy"
                title="MoneyWay Africa Office Location"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${officeDetails.coordinates.lat},${officeDetails.coordinates.lng}&z=14&output=embed`}
                className="w-full h-full min-h-[400px]"
              />
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card border border-border rounded-xl p-6 text-center hover:border-primary hover:shadow-brand transition-smooth">
            <Icon name="BuildingOfficeIcon" size={32} className="text-primary mx-auto mb-3" />
            <h4 className="font-semibold text-foreground mb-2">Modern Workspace</h4>
            <p className="text-sm text-text-secondary">
              Comfortable meeting rooms and collaborative spaces
            </p>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 text-center hover:border-primary hover:shadow-brand transition-smooth">
            <Icon name="WifiIcon" size={32} className="text-primary mx-auto mb-3" />
            <h4 className="font-semibold text-foreground mb-2">High-Speed Internet</h4>
            <p className="text-sm text-text-secondary">
              Reliable connectivity for virtual meetings and demos
            </p>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 text-center hover:border-primary hover:shadow-brand transition-smooth">
            <Icon name="TruckIcon" size={32} className="text-primary mx-auto mb-3" />
            <h4 className="font-semibold text-foreground mb-2">Easy Access</h4>
            <p className="text-sm text-text-secondary">
              Convenient location with parking and public transport
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfficeLocation;