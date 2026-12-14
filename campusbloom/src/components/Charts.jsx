import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useApp } from '../context/AppContext'
import { ATTENDANCE_THRESHOLD } from '../utils/constants'

// Chart colours (SVG needs real colour values, so they are picked from the current theme here).
export function useChartColors() {
  const { theme } = useApp()
  return theme === 'dark'
    ? { grid: '#243459', axis: '#9BA9CE', primary: '#5B9DFF', accent: '#9A90F2', success: '#52C2A2', danger: '#F0807B', muted: '#5A698F', cursor: 'rgba(91,157,255,.10)' }
    : { grid: '#E1E9F7', axis: '#56668A', primary: '#3987F5', accent: '#8175E8', success: '#42A889', danger: '#D9534F', muted: '#B4C0DA', cursor: 'rgba(57,135,245,.08)' }
}

function TooltipCard({ title, lines }) {
  return (
    <div className="chart-tooltip">
      <strong>{title}</strong>
      {lines.map((line) => <span key={line}>{line}</span>)}
    </div>
  )
}

function DayTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const day = payload[0].payload
  return <TooltipCard title={day.label} lines={[`${day.rate}% present`, `${day.present} present, ${day.absent} absent`]} />
}

// Attendance rate for each recently saved day.
export function WeeklyAttendanceChart({ days, height = 280 }) {
  const c = useChartColors()
  return (
    <div className="chart" style={{ height }} role="img" aria-label={`Attendance rate for the last ${days.length} saved days`}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={days} margin={{ top: 12, right: 8, left: -18, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke={c.grid} strokeDasharray="3 5" />
          <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: c.axis, fontSize: 12 }} interval={0} />
          <YAxis domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} tickLine={false} axisLine={false} tick={{ fill: c.axis, fontSize: 12 }} unit="%" />
          <Tooltip content={<DayTooltip />} cursor={{ fill: c.cursor }} />
          <ReferenceLine y={ATTENDANCE_THRESHOLD} stroke={c.accent} strokeDasharray="5 4" />
          <Bar dataKey="rate" radius={[8, 8, 0, 0]} maxBarSize={44}>
            {days.map((d) => <Cell key={d.date} fill={d.rate < ATTENDANCE_THRESHOLD ? c.accent : c.primary} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

// Students in each department (horizontal bars).
export function DepartmentChart({ data, height = 280 }) {
  const c = useChartColors()
  return (
    <div className="chart" style={{ height }} role="img" aria-label="Number of students in each department">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid horizontal={false} stroke={c.grid} strokeDasharray="3 5" />
          <XAxis type="number" allowDecimals={false} tickLine={false} axisLine={false} tick={{ fill: c.axis, fontSize: 12 }} />
          <YAxis type="category" dataKey="name" width={132} tickLine={false} axisLine={false} tick={{ fill: c.axis, fontSize: 12 }} />
          <Tooltip cursor={{ fill: c.cursor }} content={({ active, payload }) => active && payload?.length
            ? <TooltipCard title={payload[0].payload.name} lines={[`${payload[0].value} student${payload[0].value === 1 ? '' : 's'}`]} /> : null} />
          <Bar dataKey="value" fill={c.primary} radius={[0, 8, 8, 0]} maxBarSize={26} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

// A donut with a number in the middle and a legend underneath.
// data: [{ name, value, color }]
export function Donut({ data, centerValue, centerLabel, label }) {
  const c = useChartColors()
  const total = data.reduce((sum, d) => sum + d.value, 0)
  const shown = total === 0 ? [{ name: 'None', value: 1, color: c.grid }] : data.filter((d) => d.value > 0)
  return (
    <div className="donut">
      <div className="donut-chart" role="img" aria-label={label}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={shown} dataKey="value" nameKey="name" innerRadius="66%" outerRadius="94%" paddingAngle={shown.length > 1 ? 3 : 0} cornerRadius={6} stroke="none">
              {shown.map((d) => <Cell key={d.name} fill={d.color} />)}
            </Pie>
            <Tooltip content={({ active, payload }) => active && payload?.length && total > 0
              ? <TooltipCard title={payload[0].name} lines={[`${payload[0].value} (${Math.round((payload[0].value / total) * 100)}%)`]} /> : null} />
          </PieChart>
        </ResponsiveContainer>
        <div className="donut-center">
          <strong>{centerValue}</strong>
          <span>{centerLabel}</span>
        </div>
      </div>
      <ul className="legend">
        {data.map((d) => (
          <li key={d.name}><i style={{ background: d.color }} />{d.name}<b>{d.value}</b></li>
        ))}
      </ul>
    </div>
  )
}
