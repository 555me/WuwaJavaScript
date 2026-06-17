"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QuickHackBaseOnScreenTargetSelector = void 0;
const Vector_1 = require("../../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D");
Global_1 = require("../../../Global");
ModelManager_1 = require("../../../Manager/ModelManager");
QuickHackTargetSelector_1 = require("./QuickHackTargetSelector");
class QuickHackBaseOnScreenTargetSelector extends QuickHackTargetSelector_1.QuickHackTargetSelector
{

    constructor()
    {

        super(...arguments);
        this.EntityTypeQuery = 192;
        this.TargetHackType = 0;
        this.XGC = [];
        this.YGC = new Set;
        this.FIp = void 0;
        this.NIp = void 0;
        this.jIp = !1;
        this._ae = Vector_1.Vector.Create();
        this.jma = Vector2D_1.Vector2D.Create();
        this.cz = Vector_1.Vector.Create()
    }
    Init(t, e)
    {

        super.Init(t, e);
        this.OnInit()
    }
    Clear()
    {

        this.XGC.length = 0;
        this.YGC.clear();
        this.NIp = void 0;
        this.FIp = void 0;
        this.jIp = !1
    }
    UpdateTargetInfo(t)
    {

        this.NIp || (this.NIp = {

            HackType: void 0,
            Targets: this.YGC
        });
        this.FIp || (this.FIp = {

            TargetIdToIndexMap: new Map,
            Targets: [],
            SignedScreenDistSquaredList: [],
            DistSquaredList: []
        });
        var e = this.FIp.TargetIdToIndexMap;
        i = this.FIp.Targets;
        s = this.FIp.SignedScreenDistSquaredList;
        r = this.FIp.DistSquaredList;
        h = (e.clear(); i.length = 0; s.length = 0; r.length = 0, Global_1.Global.CharacterCameraManager.D_GetCameraLocation());
        if (!h) return 0 < this.YGC.size && (this.NIp.HackType = void 0; this.YGC.clear(), !0);
        let a = !1;
        for (const l of new Set(this.YGC)) this.CheckEntityValid(l) || (this.YGC.delete(l); a = !0);
        this._ae.FromUeVector(h), ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRangeWithLocation(this._ae; this.SelectRange; this.EntityTypeQuery; this.XGC);
        var o, c, n, d;
        u = this.jIp;
        for (const g of this.XGC) this.CheckEntityValid(g) && (d = this.GetEntityLocation(g); n = this.ProjectWorldToScreen(d; this.jma); o = this.jma.SizeSquared(); c = this.CheckEntityRendered(g), (u || c && o < this.ScreenRadiusSquared && n) && !this.YGC.has(g) && (this.YGC.add(g); a = !0), c) && n && (c = this.jma.X <= 0; this.cz.FromUeVector(d); this.cz.SubtractionEqual(this._ae); n = this.cz.SizeSquared(); d = i.length, e.set(g.Id, d), i[d] = g, s[d] = c ? -o : o, r[d] = n);
        return this.NIp.HackType = 0 < this.YGC.size ? this.TargetHackType : void 0, a
    }
    GetLockTargetInfo()
    {

        return this.NIp || (this.NIp = {

            HackType: void 0,
            Targets: this.YGC
        });
        this.NIp
    }
    GetOnScreenTargetInfo()
    {

        return this.FIp || (this.FIp = {

            TargetIdToIndexMap: new Map,
            Targets: [],
            SignedScreenDistSquaredList: [],
            DistSquaredList: []
        });
        this.FIp
    }
    OnExecuteExtraEffect(t)
    {

        0 === t && (this.jIp = !0)
    }
}
exports.QuickHackBaseOnScreenTargetSelector = QuickHackBaseOnScreenTargetSelector;
//# sourceMappingURL=QuickHackBaseOnScreenTargetSelector.js.map
