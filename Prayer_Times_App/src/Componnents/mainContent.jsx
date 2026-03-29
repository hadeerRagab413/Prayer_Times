import Prayer from "./prayer"
import axios from "axios";
import moment from 'moment';
import "moment/dist/locale/ar-dz"

import * as React from 'react';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/GridLegacy';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';

import { useState, useEffect } from "react";

moment.locale("ar-dz")

const Item = styled(Paper)(({ theme }) => ({
	backgroundColor: '#fff',
	padding: theme.spacing(1),
	textAlign: 'center',
}));

export default function MainContent ()
{
	const [selectedcity, setselectedcity] = useState({
		displayname: "القاهرة",
		apiname: "Cairo"
	})

	const avalablecities = [
		{ displayname: "القاهرة", apiname: "Cairo" },
		{ apiname: "Alexandria", displayname: "الاسكندرية" },
		{ displayname: "اسوان", apiname: "Aswan" },
		{ displayname: "بنها", apiname: "Banha" },
	]

	const prayersArray=[
		{key:"Fajr",displayname:"الفجر"},
		{key:"Dhuhr",displayname:"الظهر"},
		{key:"Asr",displayname:"العصر"},
		{key:"Maghrib",displayname:"المغرب"},
		{key:"Isha",displayname:"العشاء"},
	]

	const [nextprayerindex,setnextprayerindex]=useState(0)

	const [timings, settimings] = useState({
		Fajr: null,
		Dhuhr: null,
		Asr: null,
		Maghrib: null,
		Isha: null,
	});

	const [today, settoday] = useState("")
	const [remainingtime,setremainingtime]=useState("")

	function handlecity (event)
	{
		setselectedcity({
			apiname: event.target.value.apiname,
			displayname: event.target.value.displayname
		})
	}

	const setupcountdowntimer = () => {
		const momentnow = moment();
		let prayerindex = 0;

		if(momentnow.isAfter(moment(timings.Fajr,"HH:mm")) && momentnow.isBefore(moment(timings.Dhuhr,"HH:mm"))){
			prayerindex = 1;
		} else if(momentnow.isAfter(moment(timings.Dhuhr,"HH:mm")) && momentnow.isBefore(moment(timings.Asr,"HH:mm"))){
			prayerindex = 2;
		} else if(momentnow.isAfter(moment(timings.Asr,"HH:mm")) && momentnow.isBefore(moment(timings.Maghrib,"HH:mm"))){
			prayerindex = 3;
		} else if(momentnow.isAfter(moment(timings.Maghrib,"HH:mm")) && momentnow.isBefore(moment(timings.Isha,"HH:mm"))){
			prayerindex = 4;
		} else {
			prayerindex = 0;
		}

		setnextprayerindex(prayerindex);

		const nextprayertime = timings[prayersArray[prayerindex].key];
		if(!nextprayertime) return; // لو البيانات لسه مش جاهزة

		let nextprayermoment = moment(nextprayertime, "HH:mm");

		// لو الوقت فات (قبل الفجر) نزود يوم جديد
		if(nextprayermoment.isBefore(momentnow)){
			nextprayermoment.add(1, 'day');
		}

		const diff = moment.duration(nextprayermoment.diff(momentnow));

		const hours = String(diff.hours()).padStart(2,'0');
		const minutes = String(diff.minutes()).padStart(2,'0');
		const seconds = String(diff.seconds()).padStart(2,'0');

		setremainingtime(`${hours}:${minutes}:${seconds}`);
	}

	useEffect(() =>
	{
		axios.get(`https://api.aladhan.com/v1/timingsByAddress?address=${selectedcity.apiname}`)
			.then((response) =>
			{
				const data = response.data.data.timings;
				settimings({
					Fajr: data.Fajr,
					Dhuhr: data.Dhuhr,
					Asr: data.Asr,
					Maghrib: data.Maghrib,
					Isha: data.Isha,
				});

				const t = moment()
				settoday(t.format('Do MMMM YYYY | h:mm a'))
			})
	}, [selectedcity]);

	useEffect(()=>{
		const interval = setInterval(setupcountdowntimer, 1000);
		return () => clearInterval(interval);
	}, [timings])

	return (
		<div style={{ marginTop: "60px" }}>
			<Grid container spacing={2}>
				<Grid item xs={6}>
					<div>
						<h2> {today} </h2>
						<h1>{selectedcity.displayname}</h1>
					</div>
				</Grid>

				<Grid item xs={6}>
					<div>
						<h2>
							متبقى حتى صلاه {prayersArray[nextprayerindex]?.displayname} 
						</h2>
						<h3>{remainingtime}</h3>
					</div>
				</Grid>
			</Grid>

			<Divider />

			<Stack direction="row" justifyContent={"space-around"} sx={{ mt: 4, mb: 4 }}>
				<Prayer name="صلاة الفجر" img="/imges/2.jpg" time={timings.Fajr || "Loading..."} />
				<Prayer name="صلاة الظهر" img="/imges/1.jpg" time={timings.Dhuhr || "Loading..."} />
				<Prayer name="صلاة العصر" img="/imges/3.jpg" time={timings.Asr || "Loading..."} />
				<Prayer name="صلاة المغرب" img="/imges/4.png" time={timings.Maghrib || "Loading..."} />
				<Prayer name="صلاة العشاء" img="/imges/5.jpg" time={timings.Isha || "Loading..."} />
			</Stack>

			<Divider />

			<Stack direction="row" justifyContent="center" sx={{ mt: 4, mb: 4 }}>
				<FormControl sx={{ minWidth: 250 }} size="small">
					<InputLabel>المدينة</InputLabel>
					<Select onChange={handlecity}>
						{avalablecities.map((city) => (
							<MenuItem
								value={{ displayname: city.displayname, apiname: city.apiname }}
								key={city.apiname}
							>
								{city.displayname}
							</MenuItem>
						))}
					</Select>
				</FormControl>
			</Stack>
		</div>
	);
}