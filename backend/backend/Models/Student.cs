using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace backend.Models
{
	public class Student
	{
        public int StdId { get; set; }
        public string StdName { get; set; }
        public string StdPhone { get; set; }
        public string  StdAddress { get; set; }
        public int StdIsActive { get; set; }

    }
}