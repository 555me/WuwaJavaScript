"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AndroidDiffPatchProcedure = void 0;
const UE = require("ue");
MobileDiffPatchProcedure_1 = require("./MobileDiffPatchProcedure");
class AndroidDiffPatchProcedure extends MobileDiffPatchProcedure_1.MobileDiffPatchProcedure
{

    constructor(e, r)
    {

        super(e, r)
    }
    async HSr(r)
    {

        return new Promise(e =>
        {

            const c = UE.AndroidPermissionFunctionLibrary.AcquirePermissions(r);
            n = (r, o) =>
            {

                c.OnPermissionsGrantedDynamicDelegate.Remove(n);
                var s = new Array;
                i = r.Num();
                for (let e = 0; e < i; e++)
                {

                    var t = r.Get(e);
                    o.Get(e) || s.push(t)
                }
                e(s)
            };
            c.OnPermissionsGrantedDynamicDelegate.Add(n)
        })
    }
    async RequestPermission()
    {

        throw new Error("ts android launcher req permission not implement")
    }
}
exports.AndroidDiffPatchProcedure = AndroidDiffPatchProcedure;
//# sourceMappingURL=AndroidDiffPatchProcedure.js.map
