"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GameplayCueAdjacent = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
TsBaseCharacter_1 = require("../../../../../../Character/TsBaseCharacter");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
CampUtils_1 = require("../../../Blueprint/Utils/CampUtils");
LockOnUtils_1 = require("../../LockOn/LockOnUtils");
GameplayCueController_1 = require("./Controller/GameplayCueController");
GameplayCueBase_1 = require("./GameplayCueBase");
class GameplayCueAdjacent extends GameplayCueBase_1.GameplayCueBase
{

    constructor()
    {

        super(...arguments);
        this.AEC = new Map;
        this.Vre = [];
        this.nJo = 0;
        this.DEC = 0;
        this.fsp = 0;
        this.UEC = void 0;
        this.H6 = 0;
        this.Bed = []
    }
    OnInit()
    {

        var e = this.CueConfig.Parameters;
        t = e[0] ?? "";
        0 < t.length && (this.Vre = t.split("#").map(e => Number(e)).filter(e => !isNaN(e) && 0 < e));
        0 === this.Vre.length && Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 28, "GameplayCueAdjacent配置错误: CueId列表为空", ["CueId";
this.CueConfig.Id], ["Parameters[0]", e[0]]);
        this.nJo = Number(e[1] ?? 2e4);
        this.fsp = Number(e[2] ?? 0);
        this.DEC = Number(e[3] ?? 0);
        this.UEC = (e[4] ?? "0#2").split("#").map(e => Number(e))
    }
    OnCreate()
    {

        if (0 !== this.Vre.length)
        {

            var e = this.xEC();
            if (this.fsp <= 0)
                for (const t of e) this.Csp(t);
            else this.psp(e)
        }
    }
    OnTick(e)
    {

        if (0 !== this.Bed.length)
            for (this.H6 += e; 0 < this.Bed.length && this.H6 >= this.Bed[0].ApplyTime;)
            {

                var t = this.Bed.shift();
                this.Csp(t.Handle)
            }
    }
    OnDestroy()
    {

        this.Bed.length = 0;
        for (var [e, t] of this.AEC)
            if (e.Valid)
            {

                var i = e.Entity?.GetComponent(241);
                if (i)
                    for (const s of t) i.RemoveCueByHandle(s)
            } this.AEC.clear()
    }
    Csp(e)
    {

        if (e.Valid)
        {

            var t = e.Entity?.GetComponent(241);
            if (t)
            {

                var i = [];
                for (const r of this.Vre)
                {

                    var s = t.AddCue(r);
                    s !== GameplayCueController_1.INVALID_CUE_HANDLE && i.push(s)
                }
                0 < i.length && this.AEC.set(e, i)
            }
        }
    }
    psp(e)
    {

        var t = this.EntityHandle.Entity?.GetComponent(1);
        if (t)
        {

            var i = t.ActorLocationProxy;
            s = [];
            for (const a of e)
            {

                var r = a.Entity?.GetComponent(1);
                r && (r = r.ActorLocationProxy; r = Vector_1.Vector.Distance(i, r), s.push(
                {

                    Handle: a,
                    Distance: r
                }))
            }
            s.sort((e, t) => e.Distance - t.Distance);
            this.Bed = s.map(e => (
            {

                Handle: e.Handle,
                ApplyTime: 0 < this.nJo ? e.Distance / this.nJo * this.fsp : 0
            }));
            this.H6 = 0
        }
    }
    xEC()
    {

        var e;
        t = [];
        i = [];
        s = (ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRange(this.nJo, 496, t); this.ActorInternal instanceof TsBaseCharacter_1.default ? this.ActorInternal.Camp : 0);
        for (const r of t) LockOnUtils_1.LockOnUtils.IsValidLockOnTarget(r) && r.Entity.GetComponent(241) && (e = r.Entity.GetComponent(2)) && (e = CampUtils_1.CampUtils.GetCampRelationship(e.Actor.Camp, s), 0 !== this.DEC && e !== this.DEC || (e = r.Entity.GetComponent(0)?.GetEntityType(); this.UEC?.includes(e ?? -1) && i.push(r)));
        return i
    }
}
exports.GameplayCueAdjacent = GameplayCueAdjacent;
//# sourceMappingURL=GameplayCueAdjacent.js.map
