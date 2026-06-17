"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.RhythmShipQuickSelectLevelGirdItemLevelPanel = exports.RhythmShipQuickSelectLevelGirdItemLevel = exports
    .RhythmShipQuickSelectLevelGirdItemLevelData = exports.RhythmShipQuickSelectLevelGirdItemTitle = exports
    .RhythmShipQuickSelectLevelGirdItemTitleData = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    SyncGridProxyAbstract_1 = require("../../../../Util/Grid/SyncGridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil");
class RhythmShipQuickSelectLevelGirdItemTitleData {
    constructor(e) {
        this.Data = e, this.GetTemplateIndex = () => 0, this.CreateProxy = () => {
            return new RhythmShipQuickSelectLevelGirdItemTitle
        }
    }
}
exports.RhythmShipQuickSelectLevelGirdItemTitleData = RhythmShipQuickSelectLevelGirdItemTitleData;
class RhythmShipQuickSelectLevelGirdItemTitle extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    Refresh(e) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.TitleText)
    }
}
exports.RhythmShipQuickSelectLevelGirdItemTitle = RhythmShipQuickSelectLevelGirdItemTitle;
class RhythmShipQuickSelectLevelGirdItemLevelData {
    constructor(e) {
        this.Data = e, this.OnClickButtonCallBack = void 0, this.GetTemplateIndex = () => 1, this.CreateProxy =
        () => {
                var e = new RhythmShipQuickSelectLevelGirdItemLevel;
                return e.OnClickButtonCallBack = this.OnClickButtonCallBack, e
            }
    }
}
exports.RhythmShipQuickSelectLevelGirdItemLevelData = RhythmShipQuickSelectLevelGirdItemLevelData;
class RhythmShipQuickSelectLevelGirdItemLevel extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    constructor() {
        super(...arguments), this.OnClickButtonCallBack = void 0, this.oiC = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    OnStart() {
        this.oiC = new RhythmShipQuickSelectLevelGirdItemLevelPanel, this.oiC.CreateThenShowByActor(this
            .GetItem(0)
            .GetOwner()), this.oiC.OnClickButtonCallBack = this.OnClickButtonCallBack
    }
    Refresh(e) {
        this.oiC?.RefreshPanelByLevelId(e.LevelConfig)
    }
}
exports.RhythmShipQuickSelectLevelGirdItemLevel = RhythmShipQuickSelectLevelGirdItemLevel;
class RhythmShipQuickSelectLevelGirdItemLevelPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickButtonCallBack = void 0, this.yq = 0, this.tqt = [], this.nqe = () => {
            this.OnClickButtonCallBack?.(this.yq)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIArtText],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIText],
            [8, UE.UIButtonComponent],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [8, this.nqe]
        ]
    }
    OnStart() {
        var e = new StarItem,
            t = (e.CreateThenShowByActor(this.GetItem(2)
                .GetOwner()), new StarItem),
            i = (t.CreateThenShowByActor(this.GetItem(3)
                .GetOwner()), new StarItem);
        i.CreateThenShowByActor(this.GetItem(4)
            .GetOwner()), this.tqt.push(e, t, i)
    }
    RefreshPanelByLevelId(e) {
        this.yq = e;
        var t = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipLevelById(e);
        if (t && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), t.Name), LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(6), t.DesName), this.SetTextureByPath(t.IconTexture, this
                    .GetTexture(0)), this.GetText(7)
                .SetText(t.TimeText), this.GetArtText(1)
                .SetText("0" + t.SortNumber.toString()), ModelManager_1.ModelManager.RhythmShipModel
                .ActivityData)) {
            var i = ModelManager_1.ModelManager.RhythmShipModel.LevelSubLevelInfoMap.get(this.yq) ?? [],
                s = ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelInfoMapByLevelId(e);
            for (let e = 0; e < this.tqt.length; e++) {
                var r = this.tqt[e],
                    h = e < i.length;
                r.SetUiActive(h), h && (h = s?.get(i[e])
                    ?.uxf ?? !1, r.SetLight(h))
            }
            t = ModelManager_1.ModelManager.RhythmShipModel.GetLevelIsUnlock(this.yq);
            this.GetItem(9)
                .SetUIActive(!t)
        }
    }
}
exports.RhythmShipQuickSelectLevelGirdItemLevelPanel = RhythmShipQuickSelectLevelGirdItemLevelPanel;
class StarItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIItem]
        ]
    }
    SetLight(e) {
        this.GetItem(1)
            .SetUIActive(e)
    }
}
//# sourceMappingURL=RhythmShipQuickSelectLevelGirdItem.js.map
