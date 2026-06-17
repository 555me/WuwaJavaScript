"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorFightAttrDetailView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    MotorFightDefine_1 = require("../MotorFightDefine"),
    MotorFightDetailAttrItem_1 = require("./Item/MotorFightDetailAttrItem");
class MotorFightAttrDetailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.XLg = new Map, this.YLg = [], this.lqe = void 0, this.B7t = void 0, this.R0m =
            void 0, this.HEu = t => {
                this.B7t.SelectGridProxyByKey(t);
                t = this.JLg(t);
                this.R0m?.RefreshByData(t)
            }, this.Hwn = () => {
                var t = new MotorFightAttrTabItem;
                return t.OnToggleClickCallBack = this.HEu, t
            }, this.zLg = () => new MotorFightDetailAttrItem_1.MotorFightDetailAttrItem, this.AMo = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [2, UE.UIHorizontalLayout],
            [1, UE.UIVerticalLayout]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this
            .AMo), this.B7t = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), this.Hwn), this
            .R0m = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), this.zLg);
        var t = [],
            i = (t.push(this.B7t.RefreshByDataAsync([0, 1, 2])), this.JLg(0));
        t.push(this.R0m.RefreshByDataAsync(i)), await Promise.all(t), this.B7t.SelectGridProxy(0)
    }
    JLg(t) {
        const i = this.XLg.get(t);
        if (i) return i;
        0 === this.YLg.length && (this.YLg = [...ConfigManager_1.ConfigManager.MotorFightConfig
            .GetMotorFightAttrShow()
        ]);
        var e = [];
        for (const r of this.YLg)
            if (0 === t && r.ShowInMainGun || 1 === t && r.ShowInWingman || 2 === t && r.ShowInCommon) {
                const i = {
                    Type: t,
                    Config: r
                };
                e.push(i)
            } return this.XLg.set(t, e), e
    }
}
exports.MotorFightAttrDetailView = MotorFightAttrDetailView;
class MotorFightAttrTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.E9 = 0, this.OnToggleClickCallBack = t => {}, this.N8e = () => {
            this.OnToggleClickCallBack(this.E9)
        }
    }
    OnStart() {
        this.GetExtendToggle(1)
            .bLockStateOnSelect = !0, this.SetToggleState(!1)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIExtendToggle],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.N8e]
        ]
    }
    Refresh(t, i, e) {
        this.E9 = t, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), MotorFightDefine_1
                .motorFightAttrShowTypeToName[t]), this.GetItem(2)
            ?.SetUIActive(!1)
    }
    GetKey(t, i) {
        return t
    }
    SetToggleState(t) {
        t = t ? 1 : 0;
        this.GetExtendToggle(1)
            .SetToggleState(t)
    }
    OnSelected(t) {
        this.SetToggleState(!0)
    }
    OnDeselected(t) {
        this.SetToggleState(!1)
    }
}
//# sourceMappingURL=MotorFightAttrDetailView.js.map
