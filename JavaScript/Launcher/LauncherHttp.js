"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LauncherHttp = void 0;
const puerts_1 = require("puerts");
ue_1 = require("ue");
BAD_REQUEST = 400;
class LauncherHttp
{

    static Get(e, t, u, s)
    {

        let r = void 0;
        if (t)
        {

            r = (0, ue_1.NewMap)(ue_1.BuiltinString, ue_1.BuiltinString);
            for (var [i, c] of t) r.Add(i, c)
        }
        else r = ue_1.KuroHttp.GetDefaultHeader();
        if (u)
        {

            const n = (e, t, s) =>
            {

                u(e, t, s), (0, puerts_1.releaseManualReleaseDelegate)(n)
            };
            ue_1.KuroHttp.Get(e, r, (0, puerts_1.toManualReleaseDelegate)(n), s)
        }
        else ue_1.KuroHttp.Get(e, r, void 0, s)
    }
    static async GetAsync(t, s, r)
    {

        return new Promise((u, e) =>
        {

            LauncherHttp.Get(t, s, (e, t, s) =>
            {

                u(
                {

                    Success: e,
                    Code: t,
                    Data: s
                })
            }, r)
        })
    }
    static Post(e, t, s, u, r)
    {

        let i = void 0;
        if (s)
        {

            i = (0, ue_1.NewMap)(ue_1.BuiltinString, ue_1.BuiltinString);
            for (var [c, n] of s) i.Add(c, n)
        }
        else i = ue_1.KuroHttp.GetDefaultHeader();
        if (u)
        {

            const o = (e, t, s) =>
            {

                u(e, t, s), (0, puerts_1.releaseManualReleaseDelegate)(o)
            };
            ue_1.KuroHttp.Post(e, i, t, (0, puerts_1.toManualReleaseDelegate)(o), r)
        }
        else ue_1.KuroHttp.Post(e, i, t, void 0)
    }
    static async PostAsync(t, s, r, i)
    {

        return new Promise((u, e) =>
        {

            LauncherHttp.Post(t, s, r, (e, t, s) =>
            {

                u(
                {

                    Success: e,
                    Code: t,
                    Data: s
                })
            }, i)
        })
    }
    static SetHttpThreadActiveMinimumSleepTimeInSeconds(e)
    {

        ue_1.KuroStaticLibrary.SetHttpThreadActiveMinimumSleepTimeInSeconds(e)
    }
    static SetHttpThreadIdleMinimumSleepTimeInSeconds(e)
    {

        ue_1.KuroStaticLibrary.SetHttpThreadIdleMinimumSleepTimeInSeconds(e)
    }
    static IsConnectionInvalid(e)
    {

        var t = !e.Success && 0 === e.Code;
        e = e.Success && e.Code >= BAD_REQUEST;
        return t || e
    }
}
exports.LauncherHttp = LauncherHttp;
//# sourceMappingURL=LauncherHttp.js.map
