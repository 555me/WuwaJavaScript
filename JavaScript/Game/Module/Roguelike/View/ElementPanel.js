"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ElementPanel = void 0;
const UE = require("ue"),
    BuffById_1 = require("../../../../Core/Define/ConfigQuery/BuffById"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    RoguelikeDefine_1 = require("../Define/RoguelikeDefine"),
    ElementItem_1 = require("./ElementItem");
class TipPanel extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIText]
        ]
    }
    UpdateNum(e) {
        if (this.GetText(1)
            .SetText(e.toString()), 0 === e) LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2),
            "Roguelike_Yuansu_Empty");
        else {
            var i = ConfigManager_1.ConfigManager.RoguelikeConfig?.GetElementLevelConfigById(4);
            if (i) {
                var t = [];
                for (const n of i.AddBuffs) {
                    var s = BuffById_1.configBuffById.GetConfig(n);
                    s && t.push((s.ModifierMagnitude[0] * e / 100)
                        .toFixed(1))
                }
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i.TextId, ...t)
            } else this.GetText(2)
                .SetText("")
        }
    }
}
class ElementPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.eho = void 0, this.Mli = void 0, this.jli = () => {
            return new ElementItem_1.ElementItem
        }, this.tho = e => {
            switch (e) {
                case 1:
                    this.GetExtendToggle(0)
                        .SetToggleState(1), this.GetItem(4)
                        .SetUIActive(!0);
                    break;
                case 0:
                    this.GetExtendToggle(0)
                        .SetToggleState(0), this.GetItem(4)
                        .SetUIActive(!1)
            }
        }, this.iho = e => {
            switch (e) {
                case 1:
                    this.GetExtendToggle(5)
                        .SetToggleState(1), this.GetItem(4)
                        .SetUIActive(!0);
                    break;
                case 0:
                    this.GetExtendToggle(5)
                        .SetToggleState(0), this.GetItem(4)
                        .SetUIActive(!1)
            }
        }, this.Drp = () => {
            this.GetExtendToggle(5)
                .SetToggleState(0, !0)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIExtendToggle],
            [6, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [5, this.tho],
            [0, this.iho],
            [6, this.Drp]
        ]
    }
    async OnBeforeStartAsync() {
        this.eho = new TipPanel, await this.eho.CreateThenShowByActorAsync(this.GetItem(4)
            .GetOwner())
    }
    OnStart() {
        this.Mli = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), this.jli), this
            .GetExtendToggle(5)
            .SetToggleState(0, !0), this.GetItem(4)
            .SetUIActive(!1)
    }
    Refresh(e) {
        let i = !1,
            t = [];
        if (Array.isArray(e)) t = e;
        else {
            var [, s] = ModelManager_1.ModelManager.RoguelikeModel.GetSortElementInfoArrayMap(e?.ElementDict);
            for (const r of ModelManager_1.ModelManager.RoguelikeModel.GetParamConfigBySeasonId()
                    .ElementList) {
                let e = s.get(r);
                e = e || new RoguelikeDefine_1.ElementInfo(r, 0), t.push(e)
            }
            i = void 0 !== e && 0 < e.ElementDict.size
        }
        this.Mli.RefreshByData(t);
        let n = 0;
        t.forEach(e => {
                7 !== e.ElementId && (n += e.Count)
            }), i ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), RoguelikeDefine_1
                .ROGUELIKEVIEW_17_TEXT, n.toString()) : this.GetText(1)
            .SetText(n.toString()), this.eho.UpdateNum(n)
    }
}
exports.ElementPanel = ElementPanel;
//# sourceMappingURL=ElementPanel.js.map
