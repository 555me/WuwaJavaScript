"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GreatSwordTrialLevelItem = void 0;
const UE = require("ue"),
    BlackSwordUIAssetById_1 = require("../../../../../Core/Define/ConfigQuery/BlackSwordUIAssetById"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class GreatSwordTrialLevelItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.LevelIndex = 0, this.DisplayIndex = 0, this.ScrollViewDelegate = void 0, this
            .OnClickToggleCallBack = void 0, this.CanClickCallBack = void 0, this.OnClickToggle = t => {
                1 === t && this.OnClickToggleCallBack?.(this.LevelIndex)
            }, this.gke = () => !!this.CanClickCallBack && this.CanClickCallBack(this.LevelIndex)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UITexture],
            [3, UE.UITexture],
            [4, UE.UITexture],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.OnClickToggle]
        ]
    }
    Refresh(t, e, i) {
        this.LevelIndex = i, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.Config.TitleText), this
            .GetItem(5)
            ?.SetUIActive(!t.Unlocked), this.GetItem(6)
            ?.SetUIActive(t.Completed), this.QXc(t, i)
    }
    Clear() {}
    OnSelected(t) {}
    OnDeselected(t) {}
    GetKey(t, e) {
        return e
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), this.GetExtendToggle(0)
            .bLockStateOnSelect = !0
    }
    OnStart() {
        this.GetExtendToggle(0)
            .CanExecuteChange.Bind(this.gke)
    }
    QXc(t, e) {
        var i = BlackSwordUIAssetById_1.configBlackSwordUIAssetById.GetConfig(t.Config.UIConfigId ?? 0),
            s = i?.LevelColors ?? [],
            r = i?.PatternPaths ?? [],
            i = i?.StarPaths ?? [],
            s = s[e] ?? "#ffffff",
            r = r[e] ?? "",
            i = i[e] ?? "",
            e = UE.Color.FromHex(s),
            s = (this.GetTexture(2)
                ?.SetColor(e), this.GetTexture(3)),
            e = (this.SetTextureByPath(r, s), this.GetTexture(4)),
            r = (this.SetTextureByPath(i, e), !t.Unlocked || t.Completed);
        e?.SetUIActive(!r)
    }
    SetToggleState(t) {
        this.GetExtendToggle(0)
            ?.SetToggleState(t, !1)
    }
    GetToggleState() {
        return this.GetExtendToggle(0)
            ?.GetToggleState() ?? 0
    }
}
exports.GreatSwordTrialLevelItem = GreatSwordTrialLevelItem;
//# sourceMappingURL=GreatSwordTrialLevelItem.js.map
