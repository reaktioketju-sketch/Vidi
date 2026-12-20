import unittest,json
from pathlib import Path
from finish import score,verify

class Local(unittest.TestCase):
    def test_audio(self):
        a=score([100,110,120,130])
        self.assertEqual(len(a),48000*15*4)
        self.assertEqual(a,score([100,110,120,130]))
    def test_jobs(self):
        for name,job in json.loads(Path('jobs.json').read_text()).items():
            stamps=[s[0] for s in job['shots']]
            self.assertEqual(stamps,sorted(set(stamps)))
            self.assertEqual(stamps[0],0)
            self.assertLess(stamps[-1],15)
    @unittest.skipUnless(Path('build/Trade/Trade.mp4').is_file(),'render Trade first')
    def test_reject_dimensions(self):
        with self.assertRaisesRegex(ValueError,'Stream mismatch'):
            verify(Path('build/Trade/Trade.mp4'),{'w':1,'h':1})
if __name__=='__main__':unittest.main()
