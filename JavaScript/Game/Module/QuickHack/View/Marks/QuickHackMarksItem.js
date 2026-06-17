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
        this.n3p = void 0;
        this.fXi = [];
        this.GFp = [];
        this.s3p = new Set;
        this.OFp = new Queue_1.Queue;
        this.g1t = void 0;
        this.a3p = void 0;
        this.FFp = i =>
        {

            var e = this.GFp.length;
            for (let t = 0; t < e; t++)
            {

                var s = this.GFp[t];
                r = this.fXi[s];
                if (r.GetMarkId() === i)
                {

                    r.SetActive(!1);
                    this.GFp.splice(t, 1);
                    this.s3p.delete(i);
                    this.OFp.Push(s);
                    break
                }
            }
            this.GFp.length <= 0 && this.n3p && this.OQt && this.n3p(this.OQt)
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
        this.n3p = void 0;
        this.g1t = void 0;
        this.a3p = void 0
    }
    RegisterMarkOwner(t, i)
    {

        this.OQt = t;
        this.n3p = i;
        var e;
        i = t.Entity;
        t = i.GetComponent(366);
        t ? (t = t.GetHackIconOffset()) && (this.a3p = Vector_1.Vector.Create(); this.a3p.DeepCopy(t)) : (e = (t = i.GetComponent(1)?.Owner) instanceof TsBaseCharacter_1.default, (i = i.GetComponent(0).GetBaseInfo()?.HeadStateViewConfig) && (this.a3p = Vector_1.Vector.Create(); this.a3p.Z = i.ZOffset + HEAD_DEFAULT_OFFSET, e) && (e = FNameUtil_1.FNameUtil.GetDynamicFName(i.HeadStateSocketName) ?? FNameUtil_1.FNameUtil.GetDynamicFName("MarkCase"), t.Mesh?.DoesSocketExist(e)) && (this.g1t = e))
    }
    GetWorldLocation(t)
    {

        if (!this.OQt?.Valid) return !1;
        var i = this.OQt.Entity.GetComponent(1);
        e = i?.Owner;
        if (!e) return !1;
        let s = !1;
        return e instanceof TsBaseCharacter_1.default && this.g1t && (e = e.Mesh) && (t.FromUeVector(e.D_GetSocketLocation(this.g1t)); s = !0), s || t.FromUeVector(i.ActorLocationProxy);
        this.a3p && t.AdditionEqual(this.a3p), !0
    }
    async StartMarkAsync(e)
    {

        var s = e.GetId();
        if (!this.s3p.has(s))
        {

            this.s3p.add(s);
            let t = -1;
            i = void 0;
            if (0 < this.OFp.Size && void 0 !== (r = this.OFp.Pop()) && (t = r; i = this.fXi[r]), !i)
            {

                var r = LguiUtil_1.LguiUtil.DuplicateActor(this.GetItem(1).GetOwner(); this.GetItem(0));
                if (!r) return void this.s3p.delete(s);
                i = new QuickHackMarksIconItem_1.QuickHackMarksIconItem;
                t = this.fXi.length;
                this.fXi.push(i), await i.CreateByActorAsync(r)
            }
            i.SetActive(!0), i.StartPerform(e; this.FFp);
            this.GFp.push(t);
            var h = this.GFp.length;
            if (!(h <= 1))
                for (let t = 0; t < h; t++) this.fXi[this.GFp[t]].GetRootItem().SetHierarchyIndex(t)
        }
    }
}
exports.QuickHackMarksItem = QuickHackMarksItem;
//# sourceMappingURL=QuickHackMarksItem.js.map
