"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryTechnologyAreaItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../../Ui/Base/UiAsyncTask"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    HonamiStoryTechnologyNodeItem_1 = require("./HonamiStoryTechnologyNodeItem"),
    ROME_ICON_PATH = "/Game/Aki/UI/UIResources/Common/Atlas/SP_ComRomeText_0{0}.SP_ComRomeText_0{1}";
class HonamiStoryTechnologyAreaItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Kim = void 0, this.OnAfterRefreshOneNode = void 0
    }
    get GetNodeItemMap() {
        return this.Kim
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [14, UE.UISprite],
            [10, UE.UIItem]
        ]
    }
    OnStart() {
        this.Kim = new Map
    }
    OnBeforeDestroy() {
        this.Kim = void 0
    }
    Refresh(e, r, t) {
        var e = e.NodeIds,
            t = (t + 1)
            .toString(),
            o = (this.SetSpriteByPath(StringUtils_1.StringUtils.Format(ROME_ICON_PATH, t, t), this.GetSprite(
                14), !0), new Array),
            s = new Array;
        for (const a of e) {
            var i = ModelManager_1.ModelManager.HonamiStoryModel.GetTechNodeData(a);
            i && (o.push(i.GetConfig.IndexId), s.push(i))
        }
        for (let e = 0; e <= 6; e++) this.GetItem(e)
            .SetUIActive(o.includes(e + 1));
        this.RefreshArea(s)
    }
    RefreshArea(e) {
        new UiAsyncTask_1.UiAsyncTask("RefreshArea", async () => {
                await this.RefreshAreaItemAsync(e)
            })
            .Run()
    }
    async RefreshAreaItemAsync(e) {
        var r = [],
            t = new Map;
        for (const h of e) {
            var o = h.GetConfig.Id,
                s = this.Kim.get(o);
            s || (s = new HonamiStoryTechnologyNodeItem_1.HonamiStoryTechnologyNodeItem, this.Kim.set(o, s), r
                .push(s.CreateThenShowByActorAsync(this.GetItem(h.GetConfig.IndexId - 1)
                    .GetOwner()))), t.set(o, h)
        }
        await Promise.all(r);
        var i = [];
        for (const c of t.keys()) {
            var a = this.Kim.get(c),
                n = t.get(c);
            i.push(a.RefreshNodeAsyncByData(n))
        }
        await Promise.all(i);
        for (const m of this.Kim.values()) this.OnAfterRefreshOneNode?.(m)
    }
    CloseLineRight() {
        this.GetItem(10)
            .SetUIActive(!1)
    }
}
exports.HonamiStoryTechnologyAreaItem = HonamiStoryTechnologyAreaItem;
//# sourceMappingURL=HonamiStoryTechnologyAreaItem.js.map
