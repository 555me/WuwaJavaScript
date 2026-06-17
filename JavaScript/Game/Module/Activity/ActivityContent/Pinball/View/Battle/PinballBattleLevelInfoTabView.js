"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattleLevelInfoView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class PinballBattleLevelInfoView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OpenParam = void 0, this.$be = void 0, this.vke = () => {
            return new PinballBattleLevelInfoTargetItem
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIVerticalLayout],
            [5, UE.UIItem]
        ]
    }
    OnStart() {
        this.$be = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(4), this.vke, this.GetItem(5)
            .GetOwner())
    }
    OnBeforeShow() {
        var i = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballLevelConfigById(this.OpenParam.LevelId);
        if (i) switch (LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(1), i.Desc), this.OpenParam
            .LevelType) {
            case 1:
            case 3:
                this.GetItem(2)
                    .SetUIActive(!0);
                var t = [];
                for (let e = 0; e < i.StarCond.length; e++) {
                    var s = i.StarCond[e],
                        s = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelTargetConfigById(s),
                        s = {
                            IsSpecial: !1,
                            IsFinish: 2 === s.CondType ? this.OpenParam.Score >= s.NeedNum : 0 < this
                                .OpenParam.StarInfo[e],
                            Desc: s.CondDesc,
                            Value: s.NeedNum
                        };
                    t.push(s)
                }
                this.$be?.RefreshByData(t);
                break;
            case 2:
                this.GetItem(2)
                    .SetUIActive(!0);
                var e = [];
                for (const a of i.ScoreLevelReward.keys()) {
                    var r = {
                        IsSpecial: !0,
                        IsFinish: this.OpenParam.Score >= a,
                        Desc: "Pinball_Level_Conditon04",
                        Value: a
                    };
                    e.push(r)
                }
                this.$be?.RefreshByData(e);
                break;
            case 4:
                this.GetItem(2)
                    .SetUIActive(!1)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Pinball", 87, "找不到关卡配置", ["LevelId", this
            .OpenParam.LevelId
        ])
    }
}
exports.PinballBattleLevelInfoView = PinballBattleLevelInfoView;
class PinballBattleLevelInfoTargetItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UIItem],
            [3, UE.UISprite],
            [4, UE.UIText]
        ]
    }
    Refresh(e, i, t) {
        (e.IsSpecial ? (this.GetItem(2)
            ?.SetUIActive(!0), this.GetItem(0)
            ?.SetUIActive(!1), this.GetSprite(3)) : (this.GetItem(0)
            ?.SetUIActive(!0), this.GetItem(2)
            ?.SetUIActive(!1), this.GetSprite(1)))
        ?.SetUIActive(e.IsFinish), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), e.Desc, e.Value)
    }
}
//# sourceMappingURL=PinballBattleLevelInfoTabView.js.map
