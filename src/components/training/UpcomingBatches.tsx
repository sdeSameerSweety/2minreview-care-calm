import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { CalendarBlank, MapPin, Users, MagnifyingGlass } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface UpcomingBatchesProps {
  onApplyClick: () => void
}

const batches = [
  {
    id: 1,
    name: 'Batch 12 - Bangalore',
    startDate: '15 Feb 2024',
    city: 'Bangalore',
    mode: 'Hybrid',
    seatsTotal: 100,
    seatsAvailable: 15
  },
  {
    id: 2,
    name: 'Batch 13 - Mumbai',
    startDate: '1 Mar 2024',
    city: 'Mumbai',
    mode: 'Hybrid',
    seatsTotal: 80,
    seatsAvailable: 28
  },
  {
    id: 3,
    name: 'Batch 14 - Delhi',
    startDate: '15 Mar 2024',
    city: 'Delhi',
    mode: 'Hybrid',
    seatsTotal: 100,
    seatsAvailable: 45
  },
  {
    id: 4,
    name: 'Batch 15 - Pune',
    startDate: '1 Apr 2024',
    city: 'Pune',
    mode: 'Hybrid',
    seatsTotal: 60,
    seatsAvailable: 52
  },
  {
    id: 5,
    name: 'Batch 16 - Hyderabad',
    startDate: '15 Apr 2024',
    city: 'Hyderabad',
    mode: 'Hybrid',
    seatsTotal: 80,
    seatsAvailable: 71
  },
  {
    id: 6,
    name: 'Batch 17 - Online Only',
    startDate: '1 May 2024',
    city: 'Online',
    mode: 'Online',
    seatsTotal: 200,
    seatsAvailable: 185
  }
]

const cities = ['All Cities', 'Bangalore', 'Mumbai', 'Delhi', 'Pune', 'Hyderabad', 'Online']

export function UpcomingBatches({ onApplyClick }: UpcomingBatchesProps) {
  const [selectedCity, setSelectedCity] = useState('All Cities')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredBatches = batches.filter(batch => {
    const matchesCity = selectedCity === 'All Cities' || batch.city === selectedCity
    const matchesSearch = batch.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         batch.city.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCity && matchesSearch
  })

  const getSeatsBadge = (available: number, total: number) => {
    const percentage = (available / total) * 100
    if (percentage < 20) {
      return <Badge variant="destructive">Almost Full</Badge>
    } else if (percentage < 50) {
      return <Badge className="bg-secondary">Filling Fast</Badge>
    } else {
      return <Badge variant="secondary">Available</Badge>
    }
  }

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Upcoming Batches
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose a batch that works for you. All batches include both in-person and online options.
          </p>
        </div>

        <Card className="max-w-6xl mx-auto">
          <CardHeader>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <CardTitle>Available Batches</CardTitle>
              
              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <div className="relative flex-1 sm:flex-initial">
                  <MagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search batches..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 w-full sm:w-64"
                  />
                </div>
                
                <Select value={selectedCity} onValueChange={setSelectedCity}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {cities.map(city => (
                      <SelectItem key={city} value={city}>{city}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Batch</TableHead>
                    <TableHead>Start Date</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Seats</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredBatches.map((batch, index) => (
                    <motion.tr
                      key={batch.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="group"
                    >
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          {batch.name}
                          {batch.seatsAvailable < 20 && (
                            <Badge variant="destructive" className="text-xs">Hot</Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <CalendarBlank className="h-4 w-4" />
                          {batch.startDate}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span>{batch.city}</span>
                          <Badge variant="outline" className="text-xs">{batch.mode}</Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">
                              {batch.seatsAvailable}/{batch.seatsTotal} left
                            </span>
                          </div>
                          {getSeatsBadge(batch.seatsAvailable, batch.seatsTotal)}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button 
                          onClick={onApplyClick}
                          size="sm"
                          disabled={batch.seatsAvailable === 0}
                        >
                          {batch.seatsAvailable === 0 ? 'Full' : 'Apply'}
                        </Button>
                      </TableCell>
                    </motion.tr>
                  ))}
                </TableBody>
              </Table>
            </div>

            {filteredBatches.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No batches found matching your criteria</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
