import React, { Component } from 'react';
import { useRef } from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  SafeAreaView,
  PermissionsAndroid,
  BackHandler,
  Alert,
  TouchableOpacity
} from 'react-native';

import { DocumentView, RNPdftron, Config } from 'react-native-pdftron';

type Props = {};
export default class App extends Component<Props> {

  disabledTools = [
    Config.Tools.annotationCountTool,

    Config.Tools.annotationCreateCallout,
    Config.Tools.annotationCreateSignature,
    Config.Tools.annotationCreateLine,
    Config.Tools.annotationCreateArrow,
    Config.Tools.annotationCreatePolyline,
    Config.Tools.annotationCreateStamp,
    Config.Tools.annotationCreateRubberStamp,
    Config.Tools.annotationCreateRectangle,
    Config.Tools.annotationCreateEllipse,
    Config.Tools.annotationCreatePolygon,
    Config.Tools.annotationCreatePolygonCloud,
    Config.Tools.annotationCreateDistanceMeasurement,
    Config.Tools.annotationCreatePerimeterMeasurement,
    Config.Tools.annotationCreateAreaMeasurement,
    Config.Tools.annotationCreateFileAttachment,

    Config.Tools.annotationCreateRedactionText,
    Config.Tools.annotationCreateSmartPen,
    Config.Tools.annotationCreateFreeTextDate,
    Config.Tools.formCreateTextField,
    Config.Tools.formCreateCheckboxField,
    Config.Tools.formCreateSignatureField,
    Config.Tools.formCreateRadioField,
    Config.Tools.formCreateComboBoxField,
    Config.Tools.formCreateListBoxField,
    Config.Tools.formFill,
    Config.Tools.annotationCreateCheckMarkStamp,
    Config.Tools.annotationCreateCrossMarkStamp,
    Config.Tools.annotationCreateDotStamp,
    Config.Tools.insertPage,
    Config.Tools.annotationCreateLinkText,
    Config.Tools.annotationCreateRectAreaMeasurement,
    Config.Tools.pencilKitDrawing,
  ]
  annotationLists = [];
  currentTool = '';
  constructor(props) {
    super(props);
    this.annotationLists = [];
    this.currentTool = Config.Tools.pan;
  }

  onLeadingNavButtonPressed = () => {
    console.log('leading nav button pressed');
    if (this._viewer) {
      this._viewer.setStampImageData().then((annotationId, pageNumber, stampImageDataUrl) => {
        annotationID = '75911d3a-f1fa-7a4f-8137-5885e3a4c4ae',
        pageNumber = 1,
        stampImageData = 'https://media.sproutsocial.com/uploads/2017/02/10x-featured-social-media-image-size.png';
      });
    }

    if (Platform.OS === 'ios') {
      Alert.alert(
        'App',
        'onLeadingNavButtonPressed',
        [
          {text: 'OK', onPress: () => console.log('OK Pressed')},
        ],
        { cancelable: true }
      )
    } else {
      BackHandler.exitApp();
    }
  }

  onDocumentLoaded = () => {
    // if (this._viewer) {
    //   const xfdf = '<?xml version="1.0" encoding="UTF-8"?>\n<xfdf xmlns="http://ns.adobe.com/xfdf/" xml:space="preserve">\n\t<annots>\n\t\t<circle style="solid" width="5" color="#E44234" opacity="1" creationdate="D:20190729202215Z" flags="print" date="D:20190729202215Z" page="0" rect="138.824,653.226,236.28,725.159" title="" />\n\t\t<circle style="solid" width="5" color="#E44234" opacity="1" creationdate="D:20190729202215Z" flags="print" date="D:20190729202215Z" page="0" rect="103.114,501.958,245.067,590.92" title="" />\n\t\t<circle style="solid" width="5" color="#E44234" opacity="1" creationdate="D:20190729202216Z" flags="print" date="D:20190729202216Z" page="0" rect="117.85,336.548,328.935,451.568" title="" />\n\t\t<freetext TextColor="#363636" style="solid" width="0" opacity="1" creationdate="D:20190729202455Z" flags="print" date="D:20190729202513Z" page="0" rect="320.774,646.323,550.446,716.498" title="">\n\t\t\t<defaultstyle>font: Roboto 24pt;color: #363636</defaultstyle>\n\t\t\t<defaultappearance> 1 1 1 RG 1 1 1 rg /F0 24 Tf </defaultappearance>\n\t\t\t<contents>HELLO PDFTRON!!!</contents>\n\t\t\t<apref y="716.498" x="320.774" gennum="0" objnum="404" />\n\t\t</freetext>\n\t\t<line style="solid" width="5" color="#E44234" opacity="1" creationdate="D:20190729202507Z" flags="print" start="278.209,212.495" end="214.177,411.627" head="None" tail="OpenArrow" date="D:20190729202507Z" page="0" rect="206.039,211.73,280.589,416.387" title="" />\n\t</annots>\n\t<pages>\n\t\t<defmtx matrix="1.333333,0.000000,0.000000,-1.333333,0.000000,1056.000000" />\n\t</pages>\n\t<pdf-info version="2" xmlns="http://www.pdftron.com/pdfinfo" />\n</xfdf>';
    //   this._viewer.importAnnotations(xfdf);
    // }
  }

  onAnnotationChanged = ({action, annotations}) => {
    // console.log('action', action);
    // console.log('annotations', annotations);
    if (this._viewer) {
      this._viewer.exportAnnotations({annotList: annotations}).then((xfdf) => {
        // console.log('xfdf for annotations', xfdf);
        this.annotationLists.push(xfdf);
      });
    }
  }

  onZoomChanged = ({zoom}) => {
    // console.log('zoom', zoom);
  }

  onExportAnnotationCommand = ({action, xfdfCommand}) => {
    // console.log('action', action);
    // console.log('xfdfCommand', xfdfCommand);
  }

  setStampImageData = ({annotationId, pageNumber, stampImageDataUrl}) => {
    annotationID = '75911d3a-f1fa-7a4f-8137-5885e3a4c4ae',
    pageNumber = 1,
    stampImageData = 'https://media.sproutsocial.com/uploads/2017/02/10x-featured-social-media-image-size.png';
  }
  showAnnotations = ()=> {
    Alert.alert('Example', JSON.stringify(this.annotationLists))
  }
  render() {
    const path = "https://pdftron.s3.amazonaws.com/downloads/pl/PDFTRON_about.pdf";
    const myToolbar = {
      [Config.CustomToolbarKey.Id]: 'myToolbar',
      [Config.CustomToolbarKey.Name]: 'myToolbar', 
      [Config.CustomToolbarKey.Icon]: Config.ToolbarIcons.FillAndSign,
      [Config.CustomToolbarKey.Items]: [Config.Tools.annotationCreateArrow, Config.Tools.annotationCreateCallout, Config.Buttons.undo]
    };

    return (
      <SafeAreaView style={styles.container}>
        <DocumentView
          ref={(c) => this._viewer = c}
          // hideDefaultAnnotationToolbars={[Config.DefaultToolbars.Annotate]}
          // annotationToolbars={[Config.DefaultToolbars.Annotate, myToolbar]}
          hideAnnotationToolbarSwitcher={false}
          hideTopToolbars={false}
          hideTopAppNavBar={false}
          document={path}
          padStatusBar={true}
          showLeadingNavButton={true}
          leadingNavButtonIcon={Platform.OS === 'ios' ? 'ic_close_black_24px.png' : 'ic_arrow_back_white_24dp'}
          onLeadingNavButtonPressed={this.onLeadingNavButtonPressed}
          onDocumentLoaded={this.onDocumentLoaded}
          onAnnotationChanged={this.onAnnotationChanged}
          onExportAnnotationCommand={this.onExportAnnotationCommand}
          onZoomChanged={this.onZoomChanged}
          readOnly={false}
          useStylusAsPen={false}
          disabledElements={[Config.Buttons.userBookmarkListButton]}
          disabledTools={this.disabledTools}
          fitMode={Config.FitMode.FitPage}
          setStampImageData = {this.setStampImageData}
          openOutlineList = {true}
          onToolChanged={({previousTool, tool})=>{
            console.log('onToolChanged', previousTool, tool);
            if(tool == Config.Tools.pencilKitDrawing) {
              this._viewer.setToolMode(Config.Tools.annotationCreateFreehand);
            } else if(tool != null && tool != 'unknown tool') {
              this.currentTool = tool;
              console.log('currentTool', this.currentTool);
            }
          }}
          onPageChanged={(pageNumber) => {
            const toolCurr = this.currentTool;
            console.log('onPageChanged', pageNumber, 'currentTool', toolCurr);
            if(this._viewer && ['AnnotationCreateFreeHand', 'AnnotationCreateHighlight', 'AnnotationCreateFreeHandHighlight'].includes(toolCurr)) {
              this._viewer.commitTool().then(()=>{
                this._viewer.setToolMode(toolCurr);
              });
            }
            if(this._viewer && toolCurr == Config.Tools.annotationEraserTool) {
              this._viewer.setToolMode(Config.Tools.annotationEraserTool).then(()=>{
                this._viewer.setToolMode(Config.Tools.annotationEraserTool)
              })
            }
          }}
          inkMultiStrokeEnabled={true}
          defaultEraserType={Config.EraserType.hybridEraser}
          layoutMode={Config.LayoutMode.Facing}
        />
        <SafeAreaView style={{flexDirection: 'row', justifyContent: 'center'}}>
          <TouchableOpacity onPress={()=>this._viewer.gotoPreviousPage()} style={styles.button}>
            <Text>Go to Previous Page</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={this.showAnnotations} style={styles.button}>
            <Text>Alert Button</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={()=>this._viewer.gotoNextPage()} style={styles.button}>
            <Text>Go to Next Page</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  button: {
    backgroundColor: '#CCC',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    margin: 10
  }
});
