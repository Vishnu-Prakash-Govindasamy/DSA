var merge = function (nums1, m, nums2, n) {
  let p1 = m - 1;
  let p2 = n - 1;
  let tlen = m + n;
  for (let i = tlen - 1; i >= 0; i--) {
    if ((nums1[p1] > nums2[p2] && p1 >= 0) || p2 < 0) {
      nums1[i] = nums1[p1];
      p1--;
    } else {
      nums1[i] = nums2[p2];
      p2--;
    }
  }
};
