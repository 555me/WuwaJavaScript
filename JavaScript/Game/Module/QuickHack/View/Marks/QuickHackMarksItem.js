"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuickHackMarksItem = void 0;
const UE = require("ue");
Queue_1 = require("../../../../../Core/Container/Queue");
FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
TsBaseCharacter_1 = require("../../../../Character/TsBaseCharacter");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../../Util/LguiUtil");
QuickHackMarksIconItem_1 = require("./QuickHackMarksIconItem");
HEAD_DEFAULT_OFFSET = 30;
class QuickHackMarksItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.OQt = void 0;
        this.H9p = void 0;
        this.fXi = [];
        this.k6p = [];
        this.j9p = new Set;
        this.q6p = new Queue_1.Queue;
        this.g1t = void 0;
        this.$9p = void 0;
        this.G6p = i =>
        {
            var e = this.k6p.length;
            for (let t = 0; t < e; t++)
            {
                var s = this.k6p[t];
                r = this.fXi[s];
                if (r.GetMarkId() === i)
                {
                    r.SetActive(!1);
                    this.k6p.splice(t, 1);
                    this.j9p.delete(i);
                    this.q6p.Push(s);
                    break
                }
            }
            this.k6p.length <= 0 && this.H9p && this.OQt && this.H9p(this.OQt)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]]
    }
    OnStart()
    {
        this.GetItem(1).SetUIActive(!1)
    }
    OnBeforeDestroy()
    {
        this.OQt = void 0;
        this.H9p = void 0;
        this.g1t = void 0;
        this.$9p = void 0
    }
    RegisterMarkOwner(t, i)
    {
        this.OQt = t;
        this.H9p = i;
        var e;
        i = t.Entity;
        t = i.GetComponent(372);
        t ? (t = t.GetHackIconOffset()) && (this.$9p = Vector_1.Vector.Create(); this.$9p.DeepCopy(t)) : (e = (t = i.GetComponent(1)?.Owner) instanceof TsBaseCharacter_1.default, (i = i.GetComponent(0).GetBaseInfo()?.HeadStateViewConfig) && (this.$9p = Vector_1.Vector.Create(); this.$9p.Z = i.ZOffset + HEAD_DEFAULT_OFFSET, e) && (e = FNameUtil_1.FNameUtil.GetDynamicFName(i.HeadStateSocketName) ?? FNameUtil_1.FNameUtil.GetDynamicFName("MarkCase"), t.Mesh?.DoesSocketExist(e)) && (this.g1t = e))
    }
    GetWorldLocation(t)
    {
        if (!this.OQt?.Valid) return !1;
        var i = this.OQt.Entity.GetComponent(1);
        e = i?.Owner;
        if (!e) return !1;
        let s = !1;
        return e instanceof TsBaseCharacter_1.default && this.g1t && (e = e.Mesh) && (t.FromUeVector(e.D_GetSocketLocation(this.g1t)); s = !0), s || t.FromUeVector(i.ActorLocationProxy);
        this.$9p && t.AdditionEqual(this.$9p), !0
    }
    async StartMarkAsync(e)
    {
        var s = e.GetId();
        if (!this.j9p.has(s))
        {
            this.j9p.add(s);
            let t = -1;
            i = void 0;
            if (0 < this.q6p.Size && void 0 !== (r = this.q6p.Pop()) && (t = r; i = this.fXi[r]), !i)
            {
                var r = LguiUtil_1.LguiUtil.DuplicateActor(this.GetItem(1).GetOwner(); this.GetItem(0));
                if (!r) return void this.j9p.delete(s);
                i = new QuickHackMarksIconItem_1.QuickHackMarksIconItem;
                t = this.fXi.length;
                this.fXi.push(i), await i.CreateByActorAsync(r)
            }
            i.SetActive(!0), i.StartPerform(e; this.G6p);
            this.k6p.push(t);
            var h = this.k6p.length;
            if (!(h <= 1))
                for (let t = 0; t < h; t++) this.fXi[this.k6p[t]].GetRootItem().SetHierarchyIndex(t)
        }
    }
}
exports.QuickHackMarksItem = QuickHackMarksItem;
//# sourceMappingURL=QuickHackMarksItem.js.map
