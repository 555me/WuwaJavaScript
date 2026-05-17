"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuickHackMarksItem = void 0;
const UE = require("ue"),
    Queue_1 = require("../../../../../Core/Container/Queue"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    QuickHackMarksIconItem_1 = require("./QuickHackMarksIconItem");
class QuickHackMarksItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OQt = void 0, this.n3p = void 0, this.fXi = [], this.GFp = [], this.s3p = new Set, this.OFp = new Queue_1.Queue, this.a3p = void 0, this.FFp = t => {
            var s = this.GFp.length;
            for (let i = 0; i < s; i++) {
                var e = this.GFp[i],
                    r = this.fXi[e];
                if (r.GetMarkId() === t) {
                    r.SetActive(!1), this.GFp.splice(i, 1), this.s3p.delete(t), this.OFp.Push(e);
                    break
                }
            }
            this.GFp.length <= 0 && this.n3p && this.OQt && this.n3p(this.OQt)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        this.GetItem(1).SetUIActive(!1)
    }
    OnBeforeDestroy() {
        this.OQt = void 0, this.n3p = void 0, this.a3p = void 0
    }
    RegisterMarkOwner(i, t) {
        this.OQt = i, this.n3p = t;
        var t = i.Entity,
            i = t.GetComponent(366);
        i ? (i = i.GetHackIconOffset()) && (this.a3p = Vector_1.Vector.Create(), this.a3p.DeepCopy(i)) : (i = t.GetComponent(90)?.GetScanComposite()?.ScanInfos) && 0 < i.length && (this.a3p = Vector_1.Vector.Create(), this.a3p.DeepCopy(i[0].Offset))
    }
    GetWorldLocationOffset() {
        return this.a3p
    }
    async StartMarkAsync(s) {
        var e = s.GetId();
        if (!this.s3p.has(e)) {
            this.s3p.add(e);
            let i = -1,
                t = void 0;
            if (0 < this.OFp.Size && void 0 !== (r = this.OFp.Pop()) && (i = r, t = this.fXi[r]), !t) {
                var r = LguiUtil_1.LguiUtil.DuplicateActor(this.GetItem(1).GetOwner(), this.GetItem(0));
                if (!r) return void this.s3p.delete(e);
                t = new QuickHackMarksIconItem_1.QuickHackMarksIconItem, i = this.fXi.length, this.fXi.push(t), await t.CreateByActorAsync(r)
            }
            t.SetActive(!0), t.StartPerform(s, this.FFp), this.GFp.push(i);
            var h = this.GFp.length;
            if (!(h <= 1))
                for (let i = 0; i < h; i++) this.fXi[this.GFp[i]].GetRootItem().SetHierarchyIndex(i)
        }
    }
}
exports.QuickHackMarksItem = QuickHackMarksItem;
//# sourceMappingURL=QuickHackMarksItem.js.map