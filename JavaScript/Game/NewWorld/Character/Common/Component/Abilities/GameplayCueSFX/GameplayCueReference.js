"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GameplayCueReference = void 0;
const GameplayCueController_1 = require("./Controller/GameplayCueController");
GameplayCueBase_1 = require("./GameplayCueBase");
class GameplayCueReference extends GameplayCueBase_1.GameplayCueBase
{

    constructor()
    {

        super(...arguments);
        this.kDf = -1;
        this.qDf = [];
        this.ODf = [];
        this.Dng = void 0
    }
    OnInit()
    {

        var e = this.CueConfig.Parameters;
        if (0 < e.length && (this.kDf = Number(e[0])), 1 < e.length)
            for (const t of e[1].split("#")) this.qDf.push(Number(t))
    }
    OnCreate()
    {

        if (0 < this.qDf.length)
        {

            var e = this.GDf();
            if (e)
            {

                this.Dng = new WeakRef(e);
                for (const s of this.qDf)
                {

                    var t = e.AddCue(s,
                    {

                        Instant: this.IsInstant
                    });
                    t !== GameplayCueController_1.INVALID_CUE_HANDLE && t !== GameplayCueController_1.INSTANT_CUE_HANDLE && this.ODf.push(t)
                }
            }
        }
    }
    OnDestroy()
    {

        if (0 < this.ODf.length)
        {

            var e = this.Dng?.deref();
            if (e)
                for (const t of this.ODf) e.RemoveCueByHandle(t)
        }
        this.qDf.length = 0;
        this.ODf.length = 0;
        this.Dng = void 0
    }
    GDf()
    {

        if (0 === this.kDf) return this.EntityHandle.Entity?.GetComponent(245)?.VehicleEntity?.GetComponent(241)
    }
}
exports.GameplayCueReference = GameplayCueReference;
//# sourceMappingURL=GameplayCueReference.js.map
