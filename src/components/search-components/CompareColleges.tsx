import { ArrowLeft, Star, Trophy } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Progress } from '@/components/ui/progress'
import { getCollegeById } from '@/lib/search'

interface CompareCollegesProps {
  collegeIds: string[]
  onBack: () => void
}

export default function CompareColleges({ collegeIds, onBack }: CompareCollegesProps) {
  const colleges = collegeIds.map(id => getCollegeById(id)).filter(Boolean)

  if (colleges.length < 2) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl font-semibold mb-4">Please select at least 2 colleges to compare</p>
          <Button onClick={onBack}>Go Back</Button>
        </div>
      </div>
    )
  }

  const comparisonData = [
    {
      category: 'Overall Rating',
      colleges: colleges.map(c => ({ value: c!.rating, winner: Math.max(...colleges.map(col => col!.rating)) === c!.rating }))
    },
    {
      category: 'Average Fee',
      colleges: colleges.map(c => ({ value: `₹${(c!.averageFee / 100000).toFixed(2)}L`, winner: Math.min(...colleges.map(col => col!.averageFee)) === c!.averageFee }))
    },
    {
      category: 'Placement Rate',
      colleges: colleges.map(c => ({ value: `${c!.placementRate}%`, winner: Math.max(...colleges.map(col => col!.placementRate)) === c!.placementRate }))
    },
    {
      category: 'Reviews',
      colleges: colleges.map(c => ({ value: c!.reviewCount.toLocaleString(), winner: Math.max(...colleges.map(col => col!.reviewCount)) === c!.reviewCount }))
    },
    {
      category: 'Established',
      colleges: colleges.map(c => ({ value: c!.established, winner: Math.min(...colleges.map(col => col!.established)) === c!.established }))
    }
  ]

  const dimensions = [
    { name: 'Academics', values: [4.2, 4.7, 4.5] },
    { name: 'Placements', values: [4.5, 4.6, 4.3] },
    { name: 'Infrastructure', values: [3.8, 4.2, 4.0] },
    { name: 'Faculty', values: [4.0, 4.5, 4.2] },
    { name: 'Campus Life', values: [4.3, 4.4, 4.5] }
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-br from-primary/10 to-secondary/10 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Button variant="ghost" size="sm" onClick={onBack} className="mb-4">
            <ArrowLeft size={20} className="mr-2" />
            Back
          </Button>
          <h1 className="text-3xl font-bold">Compare Colleges</h1>
          <p className="text-muted-foreground mt-2">
            Side-by-side comparison of {colleges.length} colleges
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {colleges.map((college) => (
            <Card key={college!.id} className="p-6 text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-xl flex items-center justify-center text-4xl mx-auto mb-4">
                {college!.logo}
              </div>
              <h3 className="font-semibold text-lg mb-2">{college!.name}</h3>
              <p className="text-sm text-muted-foreground mb-3">{college!.location}</p>
              <div className="flex items-center justify-center gap-2 bg-primary/10 px-3 py-2 rounded-lg">
                <Star size={18} weight="fill" className="text-primary" />
                <span className="font-bold text-primary">{college!.rating}</span>
              </div>
            </Card>
          ))}
        </div>

        <Card className="mb-8">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[200px] font-semibold">Criteria</TableHead>
                {colleges.map((college) => (
                  <TableHead key={college!.id} className="text-center font-semibold">
                    {college!.name}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {comparisonData.map((row, idx) => (
                <TableRow key={idx}>
                  <TableCell className="font-medium">{row.category}</TableCell>
                  {row.colleges.map((data, colIdx) => (
                    <TableCell key={colIdx} className="text-center">
                      <div className="flex items-center justify-center gap-2">
                        <span className={data.winner ? 'font-bold text-primary' : ''}>
                          {data.value}
                        </span>
                        {data.winner && <Trophy size={16} weight="fill" className="text-primary" />}
                      </div>
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        <Card className="p-6">
          <h3 className="text-xl font-semibold mb-6">Dimension Comparison</h3>
          <div className="space-y-6">
            {dimensions.map((dimension, idx) => (
              <div key={idx}>
                <h4 className="font-medium mb-3">{dimension.name}</h4>
                <div className="grid grid-cols-3 gap-4">
                  {dimension.values.slice(0, colleges.length).map((value, colIdx) => {
                    const isWinner = value === Math.max(...dimension.values.slice(0, colleges.length))
                    return (
                      <div key={colIdx}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-muted-foreground">{colleges[colIdx]!.name}</span>
                          <span className={`text-sm font-semibold ${isWinner ? 'text-primary' : ''}`}>
                            {value}/5
                            {isWinner && <Trophy size={14} weight="fill" className="inline ml-1 text-primary" />}
                          </span>
                        </div>
                        <Progress value={(value / 5) * 100} className={isWinner ? 'bg-primary/20' : ''} />
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="mt-8 text-center">
          <Button onClick={onBack} size="lg">
            Continue Browsing
          </Button>
        </div>
      </div>
    </div>
  )
}
