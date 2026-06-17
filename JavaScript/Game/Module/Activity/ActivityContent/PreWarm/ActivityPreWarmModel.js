"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ActivityPreWarmModel = void 0;
const ModelBase_1 = require("../../../../../Core/Framework/ModelBase");
ActivityPreWarmCollectItemData_1 = require("./ActivityPreWarmCollectItemData");
ActivityPreWarmDefine_1 = require("./ActivityPreWarmDefine");
class ActivityPreWarmModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.Amm = new Map
    }
    CreateCollectItemData(t)
    {

        for (let e = 1; e <= ActivityPreWarmDefine_1.PREWARMTASKNUM; e++)
        {

            var r = new ActivityPreWarmCollectItemData_1.ActivityPreWarmCollectItemData(t);
            r.SetId(e);
            this.Amm.set(e, r)
        }
    }
    GetCollectItemDataById(e)
    {

        if (void 0 !== e) return this.Amm.get(e)
    }
    GetDefaultId()
    {

        let e = 1;
        t = 1;
        r = !1;
        i = !1;
        for (var [a, o] of this.Amm)
        {

            o = o.GetQuestState();
            if (e = Math.min(e, a); t = Math.max(t, a); 2 === o) return a;
            3 !== o && (r = !0), 0 !== o && 1 !== o && (i = !0)
        }
        return r ? (i, e) : t
    }
    GetLastFinishedId()
    {

        let e = 1;
        for (var [t, r] of this.Amm)
        {

            if (3 !== r.GetQuestState()) break;
            e = t
        }
        return e
    }
    GetProgressId()
    {

        let e = void 0;
        for (var [t, r] of this.Amm)
            if (2 === r.GetQuestState())
            {

                e = t;
                break
            } return e
    }
    GetAllCollectItemData()
    {

        return this.Amm
    }
    IsHasQuest(e)
    {

        for (const t of this.Amm.values())
            if (t.GetQuestId() === e) return !0;
        return !1
    }
    IsAllFinish()
    {

        for (const e of this.Amm.values())
            if (3 !== e.GetQuestState()) return !1;
        return !0
    }
    OnClear()
    {

        return this.Amm.clear(), !0
    }
}
exports.ActivityPreWarmModel = ActivityPreWarmModel;
//# sourceMappingURL=ActivityPreWarmModel.js.map
