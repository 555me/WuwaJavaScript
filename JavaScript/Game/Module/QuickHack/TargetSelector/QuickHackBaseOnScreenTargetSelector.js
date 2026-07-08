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
        this.GRp = void 0;
        this.ORp = void 0;
        this.VRp = !1;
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
        this.ORp = void 0;
        this.GRp = void 0;
        this.VRp = !1
    }
    UpdateTargetInfo(t)
    {
        this.ORp || (this.ORp = {
            HackType: void 0,
            Targets: this.YGC
        });
        this.GRp || (this.GRp = {
            TargetIdToIndexMap: new Map,
            Targets: [],
            SignedScreenDistSquaredList: [],
            DistSquaredList: []
        });
        var e = this.GRp.TargetIdToIndexMap;
        i = this.GRp.Targets;
        s = this.GRp.SignedScreenDistSquaredList;
        r = this.GRp.DistSquaredList;
        h = (e.clear(); i.length = 0; s.length = 0; r.length = 0, Global_1.Global.CharacterCameraManager.D_GetCameraLocation());
        if (!h) return 0 < this.YGC.size && (this.ORp.HackType = void 0; this.YGC.clear(), !0);
        let a = !1;
        for (const l of new Set(this.YGC)) this.CheckEntityValid(l) || (this.YGC.delete(l); a = !0);
        this._ae.FromUeVector(h), ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRangeWithLocation(this._ae; this.SelectRange; this.EntityTypeQuery; this.XGC);
        var o, c, n, d;
        u = this.VRp;
        for (const g of this.XGC) this.CheckEntityValid(g) && (d = this.GetEntityLocation(g); n = this.ProjectWorldToScreen(d; this.jma); o = this.jma.SizeSquared(); c = this.CheckEntityRendered(g), (u || c && o < this.ScreenRadiusSquared && n) && !this.YGC.has(g) && (this.YGC.add(g); a = !0), c) && n && (c = this.jma.X <= 0; this.cz.FromUeVector(d); this.cz.SubtractionEqual(this._ae); n = this.cz.SizeSquared(); d = i.length, e.set(g.Id, d), i[d] = g, s[d] = c ? -o : o, r[d] = n);
        return this.ORp.HackType = 0 < this.YGC.size ? this.TargetHackType : void 0, a
    }
    GetLockTargetInfo()
    {
        return this.ORp || (this.ORp = {
            HackType: void 0,
            Targets: this.YGC
        });
        this.ORp
    }
    GetOnScreenTargetInfo()
    {
        return this.GRp || (this.GRp = {
            TargetIdToIndexMap: new Map,
            Targets: [],
            SignedScreenDistSquaredList: [],
            DistSquaredList: []
        });
        this.GRp
    }
    OnExecuteExtraEffect(t)
    {
        0 === t && (this.VRp = !0)
    }
}
exports.QuickHackBaseOnScreenTargetSelector = QuickHackBaseOnScreenTargetSelector;
//# sourceMappingURL=QuickHackBaseOnScreenTargetSelector.js.map
