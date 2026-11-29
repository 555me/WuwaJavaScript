"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBenchData = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
DangoBrawlDefine_1 = require("../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../DangoBrawlInterface");
DangoBrawlBenchItemData_1 = require("./DangoBrawlBenchItemData");
class DangoBrawlBenchData
{
    constructor()
    {
        this.LOe = 0;
        this.dgt = new Map
    }
    get MyActivityId()
    {
        return this.LOe
    }
    Init(e, n)
    {
        this.LOe = e;
        this.fnv(n)
    }
    fnv(e)
    {
        for (const a of e.GetItemList())
        {
            var n = new DangoBrawlBenchItemData_1.DangoBrawlBenchItemData(a);
            n.MyLastAnchor = Object.assign(new DangoBrawlInterface_1.ItemSucAnchor,
            {
                SourceKind: DangoBrawlDefine_1.EDragSourceKind.Bench
            });
            this.dgt.set(a.Uid, n)
        }
    }
    AddItemDataToMap(e; n = void 0; a = DangoBrawlDefine_1.EDangoBrawlRotate.Direction0; t = !0)
    {
        e = new DangoBrawlBenchItemData_1.DangoBrawlBenchItemData(e, a);
        e.MyDropLguiPos = n;
        this.dgt.set(e.MyUid, e);
        a = void 0 !== n ? new UE.Vector2D(n.X, n.Y) : void 0;
        e.MyLastAnchor = Object.assign(new DangoBrawlInterface_1.ItemSucAnchor,
        {
            SourceKind: DangoBrawlDefine_1.EDragSourceKind.Bench,
            BenchPos: a
        }), t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBenchModified, DangoBrawlDefine_1.EDangoBrawlModifyType.Add, e.MyUid)
    }
    DelItemDataFromMap(e; n = !0)
    {
        this.dgt.has(e) && (this.dgt.delete(e), n) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBenchModified, DangoBrawlDefine_1.EDangoBrawlModifyType.Remove, e)
    }
    MoveItem(e; n = void 0; a = void 0; t = !0)
    {
        var r = this.dgt.get(e);
        if (void 0 === r) return !1;
        r.MyDropLguiPos = n, void 0 !== a && (r.MyRotation = a);
        a = void 0 !== n ? new UE.Vector2D(n.X, n.Y) : void 0;
        return r.MyLastAnchor = Object.assign(new DangoBrawlInterface_1.ItemSucAnchor,
        {
            SourceKind: DangoBrawlDefine_1.EDragSourceKind.Bench,
            BenchPos: a
        }), t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBenchModified, DangoBrawlDefine_1.EDangoBrawlModifyType.Modify, e), !0
    }
    GetItem(e)
    {
        return void 0 !== (e = this.dgt.get(e)) ? e : void 0
    }
    GetItemList()
    {
        return [...this.dgt.values()]
    }
    GetAreaCount()
    {
        return ConfigManager_1.ConfigManager.DangoBrawlConfig.GetBenchAreaSizeByActivityId(this.LOe)
    }
    HasCapacityFor(e)
    {
        return this.dgt.size + e <= DangoBrawlBenchData.ltM
    }
}(exports.DangoBrawlBenchData = DangoBrawlBenchData).ltM = 999;
//# sourceMappingURL=DangoBrawlBenchData.js.map
