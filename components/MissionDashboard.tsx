'use client';

import { useState, useEffect } from 'react';

interface TelemetryData {
  altitude: number;
  velocity: number;
  temperature: number;
  signalStrength: number;
  batteryLevel: number;
  orbitPosition: number;
}

export default function MissionDashboard() {
  const [telemetry, setTelemetry] = useState<TelemetryData>({
    altitude: 408,
    velocity: 7.66,
    temperature: -18,
    signalStrength: 92,
    batteryLevel: 87,
    orbitPosition: 0,
  });

  const [missionTime, setMissionTime] = useState(0);
  const [events, setEvents] = useState<Array<{ time: string; event: string; status: 'success' | 'warning' | 'info' }>>([
    { time: '00:00:05', event: 'Liftoff successful', status: 'success' },
    { time: '00:01:23', event: 'Stage 1 separation', status: 'success' },
    { time: '00:03:45', event: 'Fairing deployment', status: 'success' },
    { time: '00:08:52', event: 'Stage 2 engine cutoff', status: 'success' },
    { time: '00:09:15', event: 'Satellite deployment initiated', status: 'success' },
    { time: '00:12:30', event: 'Solar panels deployed', status: 'success' },
    { time: '00:15:47', event: 'Communication link established', status: 'success' },
    { time: '00:18:22', event: 'Orbital insertion confirmed', status: 'success' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMissionTime((prev) => prev + 1);

      // Simulate live telemetry updates
      setTelemetry((prev) => ({
        altitude: prev.altitude + (Math.random() - 0.5) * 0.5,
        velocity: prev.velocity + (Math.random() - 0.5) * 0.01,
        temperature: prev.temperature + (Math.random() - 0.5) * 0.3,
        signalStrength: Math.max(85, Math.min(100, prev.signalStrength + (Math.random() - 0.5) * 2)),
        batteryLevel: Math.max(80, Math.min(100, prev.batteryLevel + (Math.random() - 0.5) * 0.1)),
        orbitPosition: (prev.orbitPosition + 0.5) % 360,
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getStatusColor = (value: number, thresholds: { warning: number; critical: number }) => {
    if (value >= thresholds.warning) return 'text-green-400';
    if (value >= thresholds.critical) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="min-h-screen bg-navy p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-electric-cyan mb-2">Live Mission Status</h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-gray-300">Mission Active</span>
            </div>
            <div className="text-gray-400">|</div>
            <div className="text-gray-300">T+ {formatTime(missionTime)}</div>
          </div>
        </div>

        {/* Main dashboard grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Orbital visualization */}
          <div className="lg:col-span-2 bg-gradient-to-br from-navy to-[#0D1F3C] border border-electric-cyan/30 rounded-xl p-6">
            <h2 className="text-xl font-semibold text-electric-cyan mb-4">Orbital Position</h2>
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Earth */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-br from-blue-400 to-green-500 rounded-full shadow-lg shadow-blue-500/50">
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/30 rounded-full"></div>
              </div>

              {/* Orbit path */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
                <ellipse
                  cx="200"
                  cy="200"
                  rx="150"
                  ry="150"
                  fill="none"
                  stroke="#00E5FF"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  opacity="0.5"
                />
                {/* Satellite position */}
                <g
                  transform={`rotate(${telemetry.orbitPosition} 200 200)`}
                >
                  <circle
                    cx="200"
                    cy="50"
                    r="6"
                    fill="#FF6B35"
                    className="animate-pulse"
                  />
                  <circle
                    cx="200"
                    cy="50"
                    r="12"
                    fill="none"
                    stroke="#FF6B35"
                    strokeWidth="2"
                    opacity="0.3"
                  />
                </g>
              </svg>

              {/* Coordinates */}
              <div className="absolute bottom-0 left-0 right-0 text-center text-sm text-gray-400">
                Position: {telemetry.orbitPosition.toFixed(1)}°
              </div>
            </div>
          </div>

          {/* Key metrics */}
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-navy to-[#0D1F3C] border border-electric-cyan/30 rounded-xl p-6">
              <h3 className="text-sm text-gray-400 mb-1">Altitude</h3>
              <p className="text-3xl font-bold text-white">{telemetry.altitude.toFixed(2)}</p>
              <p className="text-sm text-gray-400">km above Earth</p>
            </div>

            <div className="bg-gradient-to-br from-navy to-[#0D1F3C] border border-electric-cyan/30 rounded-xl p-6">
              <h3 className="text-sm text-gray-400 mb-1">Velocity</h3>
              <p className="text-3xl font-bold text-white">{telemetry.velocity.toFixed(3)}</p>
              <p className="text-sm text-gray-400">km/s</p>
            </div>

            <div className="bg-gradient-to-br from-navy to-[#0D1F3C] border border-electric-cyan/30 rounded-xl p-6">
              <h3 className="text-sm text-gray-400 mb-1">Temperature</h3>
              <p className="text-3xl font-bold text-white">{telemetry.temperature.toFixed(1)}°C</p>
              <p className="text-sm text-gray-400">External sensor</p>
            </div>
          </div>
        </div>

        {/* System status panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-navy to-[#0D1F3C] border border-electric-cyan/30 rounded-xl p-4">
            <h3 className="text-sm text-gray-400 mb-2">Signal Strength</h3>
            <div className="flex items-end gap-1 mb-2">
              <p className={`text-2xl font-bold ${getStatusColor(telemetry.signalStrength, { warning: 90, critical: 70 })}`}>
                {telemetry.signalStrength.toFixed(0)}%
              </p>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div
                className="bg-electric-cyan h-2 rounded-full transition-all duration-300"
                style={{ width: `${telemetry.signalStrength}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-navy to-[#0D1F3C] border border-electric-cyan/30 rounded-xl p-4">
            <h3 className="text-sm text-gray-400 mb-2">Battery Level</h3>
            <div className="flex items-end gap-1 mb-2">
              <p className={`text-2xl font-bold ${getStatusColor(telemetry.batteryLevel, { warning: 85, critical: 70 })}`}>
                {telemetry.batteryLevel.toFixed(0)}%
              </p>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div
                className="bg-green-400 h-2 rounded-full transition-all duration-300"
                style={{ width: `${telemetry.batteryLevel}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-navy to-[#0D1F3C] border border-electric-cyan/30 rounded-xl p-4">
            <h3 className="text-sm text-gray-400 mb-2">Power Systems</h3>
            <p className="text-2xl font-bold text-green-400 mb-2">NOMINAL</p>
            <div className="flex gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-navy to-[#0D1F3C] border border-electric-cyan/30 rounded-xl p-4">
            <h3 className="text-sm text-gray-400 mb-2">Communication</h3>
            <p className="text-2xl font-bold text-green-400 mb-2">ACTIVE</p>
            <div className="flex gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
            </div>
          </div>
        </div>

        {/* Mission events log */}
        <div className="bg-gradient-to-br from-navy to-[#0D1F3C] border border-electric-cyan/30 rounded-xl p-6">
          <h2 className="text-xl font-semibold text-electric-cyan mb-4">Mission Events</h2>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {events.map((event, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-3 bg-navy/50 rounded-lg border border-gray-700 hover:border-electric-cyan/50 transition-all"
              >
                <div
                  className={`w-2 h-2 rounded-full ${
                    event.status === 'success'
                      ? 'bg-green-400'
                      : event.status === 'warning'
                      ? 'bg-yellow-400'
                      : 'bg-blue-400'
                  }`}
                ></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-white font-medium">{event.event}</span>
                    <span className="text-gray-400 text-sm">T+ {event.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
