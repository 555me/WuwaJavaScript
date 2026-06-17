"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsTalentTreeAreaItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../../Ui/Base/UiAsyncTask"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    SurvivorsTalentTreeSkillNodeItem_1 = require("./SurvivorsTalentTreeSkillNodeItem");
class SurvivorsTalentTreeAreaItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.NodeItemMap = void 0, this.OnAfterRefreshOneNode = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem]
        ]
    }
    OnStart() {
        this.NodeItemMap = new Map
    }
    Refresh(e, r, s) {
        var e = e.NodeIds,
            s = "SurvivorTreeNum_" + (s + 1),
            s = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(s),
            t = (this.SetSpriteByPath(s, this.GetSprite(0), !0), new Array),
            i = new Array;
        for (const o of e) {
            var a = ModelManager_1.ModelManager.SurvivorsRogueModel.ActivityData.GetTalentNodeById(o);
            a && (t.push(a.IndexId), i.push(a))
        }
        for (let e = 1; e <= 7; e++) this.GetItem(e)
            .SetUIActive(t.includes(e));
        this.RefreshArea(i)
    }
    RefreshArea(e) {
        new UiAsyncTask_1.UiAsyncTask("RefreshArea", async () => {
                await this.RefreshAreaItemAsync(e)
            })
            .Run()
    }
    async RefreshAreaItemAsync(e) {
        var r, s, t = [],
            i = [];
        for (const o of e) {
            var a = this.NodeItemMap.get(o);
            a || (a = new SurvivorsTalentTreeSkillNodeItem_1.SurvivorsTalentTreeSkillNodeItem, this.NodeItemMap
                .set(o, a), t.push(a.CreateThenShowByActorAsync(this.GetItem(o.IndexId)
                    .GetOwner())))
        }
        await Promise.all(t);
        for ([r, s] of this.NodeItemMap.entries()) i.push(s.RefreshNodeAsyncByData(r));
        await Promise.all(i);
        for (const n of this.NodeItemMap.values()) this.OnAfterRefreshOneNode?.(n)
    }
}
exports.SurvivorsTalentTreeAreaItem = SurvivorsTalentTreeAreaItem;
//# sourceMappingURL=SurvivorsTalentTreeAreaItem.js.map
