"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VisionRefineAttributeSelectView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    CalabashDefine_1 = require("../../CalabashDefine"),
    AttributeSelectPanel_1 = require("./AttributeSelectPanel");
class VisionRefineAttributeSelectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this._Xe = -1, this.gh1 = void 0, this.b1c = [], this.nvt = void 0, this.L1c =
            void 0, this.lAg = void 0, this.p5t = () => {
                this.L1c && this.L1c(this.gh1), this.CloseMe()
            }, this.j_1 = i => {
                this.gh1 = i, this.Tke(), this.C4e()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.p5t]
        ]
    }
    async OnBeforeStartAsync() {
        this.GetItem(3)
            .SetUIActive(!1), this.GetButton(0)
            .RootUIComp.SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4),
                "VisionRefineAttributeSelectTitle"), this.nvt = new AttributeSelectPanel_1.AttributeSelectPanel,
            this.nvt.CallBackClick = this.j_1, await this.nvt.CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner())
    }
    OnStart() {
        var i, e, t = this.OpenParam,
            s = (this._Xe = t.IncId, this.L1c = t.Callback, this.lAg = t.GetSelectedPropItemIdList, this.gh1 = t
                .SelectAttribute, ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomDataBase(this._Xe)),
            r = s.GetMainPropShowAttributeList(1)[0],
            h = ModelManager_1.ModelManager.CalabashModel.GetVisionRefineRecommendAttributes(s.GetCost(), s
                .GetFetterGroupId()),
            s = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomMainPropItemRefineAvailableIdList(s
                .GetConfigId()),
            a = new Array;
        let n = void 0;
        for ([i, e] of s.entries()) {
            var o = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomMainPropertyItemId(e),
                o = {
                    PropItemId: e,
                    PropIndexId: o.PropId,
                    IsRecommend: !!t.DataConfirmed && h.includes(o.PropId),
                    IsDisable: !!t.DataConfirmed && r.Id === o.PropId
                };
            a.push(o), void 0 !== t.SelectAttribute && t.SelectAttribute.PropItemId === e && (n = i)
        }
        this.b1c = a, this.nvt.RefreshByData(this.b1c, n), this.C4e()
    }
    OnBeforeShow() {
        this.Tke()
    }
    Tke() {
        this.gh1 ? this.GetButton(1)
            .SetSelfInteractive(!0) : this.GetButton(1)
            .SetSelfInteractive(!1)
    }
    C4e() {
        if (this.lAg) {
            var e = this.lAg(),
                t = this.gh1?.PropItemId;
            if (void 0 !== t && 0 < e.length) {
                let i = 0;
                for (const s of e) s === t && (i += 1);
                if (0 < i) return this.GetItem(5)
                    ?.SetUIActive(!0), void LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6),
                        CalabashDefine_1.VISION_REFINE_CAN_REFINE_WITH_NUMBER_TEXT_ID, i)
            }
        }
        this.GetItem(5)
            ?.SetUIActive(!1)
    }
}
exports.VisionRefineAttributeSelectView = VisionRefineAttributeSelectView;
//# sourceMappingURL=VisionRefineAttributeSelectView.js.map
