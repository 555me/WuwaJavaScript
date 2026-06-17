"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CollectionGridItemData = exports.CollectionGridItem = exports.CollectionGridItemPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    LoopScrollSmallItemGrid_1 = require("../../../Common/SmallItemGrid/LoopScrollSmallItemGrid"),
    SyncGridProxyAbstract_1 = require("../../../Util/Grid/SyncGridProxyAbstract");
class CollectionGridItemPanel extends LoopScrollSmallItemGrid_1.LoopScrollSmallItemGrid {
    constructor() {
        super(...arguments), this.Data = void 0, this.NeedSelectedState = !0, this.OnClickCallBack = t => {},
            this.kqe = () => {
                this.OnClickCallBack(this.Data), this.NeedSelectedState || this.SetToggleState(!1)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UISprite],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIExtendToggle]
        ], this.BtnBindInfo = [
            [7, this.kqe]
        ]
    }
    OnRefresh(t, e, i) {
        this.Refresh(t)
    }
    Refresh(t) {
        var e = (this.Data = t)
            .Config,
            i = ConfigManager_1.ConfigManager.MotorFightConfig.GetMotorFightQuality(e.Quality),
            i = (this.SetSpriteByPath(i.SmallGridBg, this.GetSprite(0), !1), this.SetTextureByPath(e.Icon, this
                    .GetTexture(1)), this.GetText(3)
                .SetText("x" + t.Num.toString()), ConfigManager_1.ConfigManager.MotorFightConfig
                .GetMotorFightItemType(e.Type));
        this.SetLeftTopIconVisible(i.Icon)
    }
    SetToggleState(t) {
        t = t ? 1 : 0;
        this.GetExtendToggle(7)
            .SetToggleState(t)
    }
}
exports.CollectionGridItemPanel = CollectionGridItemPanel;
class CollectionGridItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    constructor() {
        super(...arguments), this.Q$l = void 0, this.OnClickCb = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    OnStart() {
        this.Q$l = new CollectionGridItemPanel, this.Q$l.CreateThenShowByActor(this.GetItem(0)
            .GetOwner()), this.Q$l.OnClickCallBack = this.OnClickCb
    }
    Refresh(t) {
        this.Q$l?.Refresh(t)
    }
    SetToggleState(t) {
        this.Q$l?.SetToggleState(t)
    }
}
exports.CollectionGridItem = CollectionGridItem;
class CollectionGridItemData {
    constructor() {
        this.Data = void 0, this.OnClickCb = void 0
    }
    GetTemplateIndex() {
        return 1
    }
    CreateProxy() {
        const e = new CollectionGridItem;
        return e.OnClickCb = t => {
            this.OnClickCb(t, e)
        }, e
    }
}
exports.CollectionGridItemData = CollectionGridItemData;
//# sourceMappingURL=MotorcycleArrowCollectionGridItem.js.map
