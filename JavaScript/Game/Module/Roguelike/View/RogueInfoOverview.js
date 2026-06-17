"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RogueInfoOverview = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiViewSequence_1 = require("../../../Ui/Base/UiViewSequence"),
    UiManager_1 = require("../../../Ui/UiManager"),
    AttributeItem_1 = require("../../Common/AttributeItem"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    PhantomSelectItem_1 = require("./PhantomSelectItem"),
    RoleSelectItem_1 = require("./RoleSelectItem");
class RogueInfoOverview extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.PhantomItem = void 0, this.RoleItem = void 0, this.AttributeItemList = [],
            this.UiViewSequence = void 0, this.HLn = void 0, this.Rho = () => {
                var e;
                this.HLn && (e = this.HLn.GetAttrList(), UiManager_1.UiManager.OpenView(
                    "RogueAttributeDetailView", e))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [4, this.Rho]
        ]
    }
    OnBeforeCreateImplement() {
        this.UiViewSequence = new UiViewSequence_1.UiBehaviorLevelSequence(this), this.AddUiBehavior(this
            .UiViewSequence)
    }
    async OnBeforeStartAsync() {
        this.RoleItem = new RoleSelectItem_1.RoleSelectItem, await this.RoleItem.CreateThenShowByActorAsync(this
                .GetItem(1)
                .GetOwner()), this.PhantomItem = new PhantomSelectItem_1.PhantomSelectItem(!1), await this
            .PhantomItem.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner())
    }
    OnStart() {
        this.PhantomItem?.SetToggleRaycastTarget(!1), this.Uho(), this.sf0()
    }
    Uho() {
        var i = CommonParamById_1.configCommonParamById.GetIntArrayConfig("RoleAttributeDisplay6"),
            s = this.GetItem(2),
            r = this.GetItem(3),
            a = [];
        const o = i.length;
        for (let t = 0; t < o; ++t) {
            let e = void 0;
            e = 0 === t ? r : LguiUtil_1.LguiUtil.CopyItem(r, s);
            const h = i[t],
                u = new AttributeItem_1.AttributeItem;
            var n = u.CreateThenShowByActorAsync(e.GetOwner())
                .then(() => {
                    var e = {
                        Id: h,
                        IsRatio: !1,
                        CurValue: 0,
                        BgActive: 2 < o && t % 2 == 0
                    };
                    u.Refresh(e, !1, t)
                });
            this.AttributeItemList.push(u), a.push(n)
        }
        Promise.all(a)
            .then(() => {
                this.UpdateAttribute()
            })
    }
    UpdateAttribute() {
        if (this.HLn) {
            var t = CommonParamById_1.configCommonParamById.GetIntArrayConfig("RoleAttributeDisplay6");
            for (let e = 0; e < this.AttributeItemList.length; ++e) {
                var i = this.AttributeItemList[e],
                    s = t[e],
                    s = this.HLn.RogueInfo.GetAttributeValue(s);
                i.SetCurrentValue(s), i.SetActive(!0)
            }
        }
    }
    SetViewModel(e) {
        this.HLn = e, this.sf0(), this.UpdateAttribute()
    }
    RefreshPanel() {
        this.sf0()
    }
    sf0() {
        var e, t;
        this.HLn && (void 0 !== (e = this.HLn.PhantomEntry) ? (t = {
                    RogueGainEntry: e,
                    RoguelikeInfo: this.HLn.RogueInfo
                }, this.PhantomItem?.Update(t), t = ConfigManager_1.ConfigManager.RoguelikeConfig
                .GetRoguePhantomConfig(e.ConfigId), this.PhantomItem?.GetRootItem()
                .SetUIActive(void 0 !== t)) : this.PhantomItem?.GetRootItem()
            .SetUIActive(!1), e = this.HLn.RoleEntry, this.RoleItem?.Update(e), t = ConfigManager_1
            .ConfigManager.RoguelikeConfig.GetRogueCharacterConfig(e.ConfigId), this.RoleItem?.GetRootItem()
            .SetUIActive(void 0 !== t))
    }
}
exports.RogueInfoOverview = RogueInfoOverview;
//# sourceMappingURL=RogueInfoOverview.js.map
