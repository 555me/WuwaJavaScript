"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.setPrefabText = exports.predefPrefabSetting = exports.NEW_TAG = void 0;
const UE = require("ue"),
    LanguageSystem_1 = require("../../../../Core/Common/LanguageSystem"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    StringBuilder_1 = require("../../../../Core/Utils/StringBuilder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ConcertoResponseItem_1 = require("../../BattleUi/Views/ConcertoResponseItem"),
    LguiUtil_1 = require("../../Util/LguiUtil");

function setPrefabText(e, r) {
    var t = new StringBuilder_1.StringBuilder;
    const o = [];
    let n = [];
    const a = [];
    let i = 0;
    for (let e = 0; e < r.length;) {
        var s = r.indexOf("[", e);
        if (-1 === s) {
            t.Append(r.substring(e, r.length));
            break
        }
        t.Append(r.substring(e, s));
        var u = r.indexOf("]", s);
        if (!(s < u)) {
            t.Append(r.substring(s + 1, r.length));
            break
        }
        s = r.substring(s + 1, u).split(",");
        if (0 < s.length) {
            o.push({
                PrefabKey: s[0],
                Args: s
            });
            var g = exports.predefPrefabSetting.get(s[0]);
            if (g) {
                var l = g.GetPrefabPathFunc(s);
                a.push(l.length), n = n.concat(l), e = u + 1;
                for (let e = 0; e < l.length; e++) t.Append("<snidx="), t.Append(i), t.Append("/>"), i++
            } else if (LanguageSystem_1.LanguageSystem.PackageLanguage === CommonDefine_1.THAILAND_ISO639_1) return
        } else if (LanguageSystem_1.LanguageSystem.PackageLanguage === CommonDefine_1.THAILAND_ISO639_1) return
    }
    LguiUtil_1.LguiUtil.LoadAndSetText(e, t.ToString(), n, n => {
        let i = 0;
        o.forEach((e, r, t) => {
            var o = exports.predefPrefabSetting.get(e.PrefabKey);
            o?.Callback && o.Callback(n.slice(i, i + a[r]), e.Args), i += a[r]
        })
    })
}
exports.NEW_TAG = "New:", exports.predefPrefabSetting = new Map([
    ["FightConcertoStateGuide", {
        GetPrefabPathFunc: () => {
            const t = [];
            return ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(!0).forEach((e, r) => {
                t.push("/Game/Aki/UI/UIResources/UiFight/Prefabs/FightConcertoState.FightConcertoState")
            }), t
        },
        Callback: (o, e) => {
            ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(!0).forEach((e, r) => {
                if (r < o.length) {
                    const t = new ConcertoResponseItem_1.ConcertoResponseItem;
                    t.CreateByActorAsync(o[r]).then(() => {
                        t.Refresh(ModelManager_1.ModelManager.BattleUiModel.GetRoleData(e.Id)), o[r].GetComponentByClass(UE.UIItem.StaticClass()).SetUIActive(!0)
                    })
                }
            })
        }
    }]
]), exports.setPrefabText = setPrefabText;
//# sourceMappingURL=GuidePrefabDefine.js.map